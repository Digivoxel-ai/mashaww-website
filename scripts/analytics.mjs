// Lightweight, centralized, privacy-first analytics & dataLayer engine.
//
// Guarantees:
// 1. Zero external network requests or cookies until:
//    - ANALYTICS_CONFIG.mode is "gtm" OR "ga4" (mutually exclusive)
//    - Valid production ID matches GTM-XXXX or G-XXXX
//    - Current host is in ANALYTICS_CONFIG.productionHosts (excludes localhost/staging)
//    - Analytics consent is granted (Consent Mode v2 defaults all denied)
// 2. Strict PII scrubbing before any push to window.dataLayer.
// 3. Deduplicated page_view tracking on direct loads & SPA client navigations.
// 4. All business conversion events captured through a single delegated setup.

import { ANALYTICS_CONFIG } from "./analytics-config.mjs";

const GTM_ID_RE = /^GTM-[A-Z0-9]{4,}$/;
const GA4_ID_RE = /^G-[A-Z0-9]{4,}$/;

const FORBIDDEN_PARAM_KEYS = new Set([
  "name",
  "full_name",
  "first_name",
  "last_name",
  "email",
  "email_address",
  "phone",
  "phone_number",
  "tel",
  "mobile",
  "message",
  "requirements",
  "comments",
  "address",
  "street",
  "postal_code",
  "ip",
  "ip_address",
  "password",
  "token",
  "user_id",
]);

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE_RE = /(?:\+?\d[\d\s().-]{7,}\d)/g;

const QUEUE_LIMIT = 100;
const state = {
  initialized: false,
  providerLoaded: false,
  lastPageKey: null,
  pageViewTimer: null,
  formStartedOnPage: false,
  viewedEvents: new Set(),
  videoMilestones: new Map(),
  queuedEvents: [],
  observer: null,
  domObserver: null,
};

function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function isProductionHost() {
  if (!isBrowser()) return false;
  const host = window.location.hostname.toLowerCase();
  if (!host || host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
    return false;
  }
  return ANALYTICS_CONFIG.productionHosts.includes(host);
}

function isDebugEnabled() {
  if (!isBrowser()) return false;
  if (ANALYTICS_CONFIG.debugLog) return true;
  try {
    return new URLSearchParams(window.location.search).get("analytics_debug") === "1";
  } catch {
    return false;
  }
}

function getPrivacySignalDenied() {
  if (!isBrowser()) return false;
  if (ANALYTICS_CONFIG.respectGlobalPrivacyControl && navigator.globalPrivacyControl === true) {
    return true;
  }
  if (ANALYTICS_CONFIG.respectDoNotTrack && (navigator.doNotTrack === "1" || window.doNotTrack === "1")) {
    return true;
  }
  return false;
}

export function getConsentState() {
  if (!isBrowser()) return "denied";
  if (getPrivacySignalDenied()) return "denied";
  try {
    const saved = window.localStorage.getItem(ANALYTICS_CONFIG.consentStorageKey);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    // Storage may be blocked in strict privacy modes.
  }
  return ANALYTICS_CONFIG.consentRequired ? "unset" : "granted";
}

function applyConsentUpdate(choice) {
  const analyticsStorage = choice === "granted" ? "granted" : "denied";
  const payload = {
    analytics_storage: analyticsStorage,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
  ensureDataLayer();
  window.gtag?.("consent", "update", payload);
  window.dataLayer.push({
    event: "consent_update",
    consent_analytics: analyticsStorage,
    consent_advertising: "denied",
  });
}

export function setConsentState(choice) {
  if (!isBrowser()) return "denied";
  const next = choice === "granted" && !getPrivacySignalDenied() ? "granted" : "denied";
  try {
    window.localStorage.setItem(ANALYTICS_CONFIG.consentStorageKey, next);
  } catch {
    // Ignore storage errors.
  }
  applyConsentUpdate(next);
  if (next === "granted") {
    maybeLoadProvider();
  }
  return next;
}

function resetConsentState() {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(ANALYTICS_CONFIG.consentStorageKey);
  } catch {
    // Ignore storage errors.
  }
  applyConsentUpdate("denied");
}

function ensureDataLayer() {
  if (!isBrowser()) return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
}

function sanitizeValue(value) {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "boolean" || typeof value === "number") return value;
  if (Array.isArray(value)) {
    return value
      .map((item) => sanitizeValue(item))
      .filter((item) => item !== undefined)
      .slice(0, 12);
  }
  if (typeof value === "string") {
    const trimmed = value.trim().slice(0, 200);
    if (!trimmed) return undefined;
    return trimmed
      .replace(EMAIL_RE, "[redacted-email]")
      .replace(PHONE_RE, "[redacted-phone]");
  }
  return undefined;
}

export function sanitizeParams(raw = {}) {
  const out = {};
  for (const [key, val] of Object.entries(raw)) {
    const lower = key.toLowerCase();
    if (FORBIDDEN_PARAM_KEYS.has(lower)) continue;
    const clean = sanitizeValue(val);
    if (clean !== undefined) out[key] = clean;
  }
  return out;
}

function getValidatedProvider() {
  const mode = ANALYTICS_CONFIG.mode;
  if (mode === "gtm" && GTM_ID_RE.test(ANALYTICS_CONFIG.gtmContainerId)) {
    return { mode: "gtm", id: ANALYTICS_CONFIG.gtmContainerId };
  }
  if (mode === "ga4" && GA4_ID_RE.test(ANALYTICS_CONFIG.ga4MeasurementId)) {
    return { mode: "ga4", id: ANALYTICS_CONFIG.ga4MeasurementId };
  }
  return null;
}

function hasExistingGoogleTagScript() {
  return Boolean(
    document.querySelector(
      'script[src*="googletagmanager.com/gtm.js"], script[src*="googletagmanager.com/gtag/js"]',
    ),
  );
}

function maybeLoadProvider() {
  if (!isBrowser() || state.providerLoaded) return false;
  if (!isProductionHost()) return false;
  if (getConsentState() !== "granted") return false;
  const provider = getValidatedProvider();
  if (!provider) return false;
  if (hasExistingGoogleTagScript()) {
    state.providerLoaded = true;
    return false;
  }

  ensureDataLayer();
  if (provider.mode === "gtm") {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(provider.id)}`;
    script.dataset.masshawAnalytics = "gtm";
    document.head.appendChild(script);
    state.providerLoaded = true;
    return true;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(provider.id)}`;
  script.dataset.masshawAnalytics = "ga4";
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", provider.id, {
    send_page_view: false, // Controlled explicitly by trackPageView() for SPA deduplication.
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  state.providerLoaded = true;
  return true;
}

export function trackEvent(eventName, params = {}) {
  if (!isBrowser() || !eventName) return null;
  const cleanParams = sanitizeParams({
    page_path: window.location.pathname,
    page_title: document.title,
    ...params,
  });

  const record = {
    event: eventName,
    ...cleanParams,
  };

  ensureDataLayer();
  window.dataLayer.push(record);
  state.queuedEvents.push(record);
  if (state.queuedEvents.length > QUEUE_LIMIT) {
    state.queuedEvents.shift();
  }

  if (state.providerLoaded && ANALYTICS_CONFIG.mode === "ga4" && typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }

  if (isDebugEnabled()) {
    console.info("[masshaw-analytics]", eventName, cleanParams);
  }
  return record;
}

function trackPageView(reason = "load") {
  if (!isBrowser()) return;
  const key = `${window.location.pathname}${window.location.search}`;
  if (key === state.lastPageKey) return;
  state.lastPageKey = key;

  // Reset per-page guards on route transition
  state.formStartedOnPage = false;
  state.viewedEvents.clear();
  state.videoMilestones.clear();

  trackEvent("page_view", {
    page_location: `${window.location.origin}${key}`,
    page_path: window.location.pathname,
    page_title: document.title,
    page_referrer: document.referrer || undefined,
    navigation_type: reason,
    environment: isProductionHost() ? "production" : "development",
  });

  // Re-scan newly rendered event cards after SPA transitions
  window.setTimeout(() => observeEventCards(), 250);
}

function schedulePageView(reason) {
  if (!isBrowser()) return;
  window.clearTimeout(state.pageViewTimer);
  state.pageViewTimer = window.setTimeout(() => trackPageView(reason), 120);
}

function getLinkLocation(el) {
  if (el.closest("footer, .masshaw-site-footer")) return "footer";
  if (el.closest(".framer-0frwu, nav, [role='navigation']")) return "navigation";
  if (el.closest(".masshaw-about-upcoming-preview")) return "about_upper_preview";
  if (el.closest(".masshaw-events-featured")) return "events_featured";
  if (el.closest(".masshaw-events-tour-section")) return "events_tour_list";
  if (el.closest(".masshaw-events-announced")) return "events_announced";
  if (el.classList?.contains("masshaw-home-events-chip")) return "home_floating_cta";
  if (el.closest("[data-masshaw-about]")) return "about_page";
  return "page_body";
}

function classifySocialNetwork(href) {
  try {
    const host = new URL(href, window.location.origin).hostname.toLowerCase();
    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube";
    if (host.includes("linkedin.com")) return "linkedin";
    if (host.includes("facebook.com")) return "facebook";
    if (host.includes("x.com") || host.includes("twitter.com")) return "x";
    return null;
  } catch {
    return null;
  }
}

function handleClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  // Work page portfolio category filter buttons
  const filterBtn = target.closest('button[type="button"][aria-pressed]');
  if (filterBtn && window.location.pathname === "/work") {
    const rawLabel = (filterBtn.textContent || "").trim();
    const category = rawLabel.replace(/\s*\d+\s*$/, "").trim();
    if (category) {
      trackEvent("work_category_select", {
        category,
        cta_location: "work_filter_bar",
      });
    }
    return;
  }

  const anchor = target.closest("a[href]");
  if (!anchor) return;

  const href = anchor.getAttribute("href") || "";
  const label = (anchor.textContent || anchor.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
  const location = anchor.dataset.ctaLocation || getLinkLocation(anchor);

  // 1. Official ticket booking clicks (external intent — NOT completed ticket sales)
  if (
    anchor.dataset.bookingProvider ||
    /district\.in|bookmyshow\.com|insider\.in|ticketmaster/i.test(href)
  ) {
    trackEvent("ticket_booking_click", {
      event_id: anchor.dataset.eventId || undefined,
      artist: anchor.dataset.eventArtist || undefined,
      city: anchor.dataset.eventCity || undefined,
      venue: anchor.dataset.eventVenue || undefined,
      event_status: anchor.dataset.eventStatus || undefined,
      booking_provider: anchor.dataset.bookingProvider || "external",
      destination_url: href,
      cta_location: location,
      intent_type: "external_ticket_redirect",
    });
    return;
  }

  // 2. Book a call CTA
  if (/book a call/i.test(label)) {
    trackEvent("book_a_call_click", {
      cta_location: location,
      cta_label: "Book a call",
      destination_url: href,
    });
    return;
  }

  // 3. Start a project CTA
  if (/start a project/i.test(label)) {
    trackEvent("start_a_project_click", {
      cta_location: location,
      cta_label: "Start a project",
      destination_path: href,
    });
    return;
  }

  // 4. Upcoming Events discovery CTAs (home chip, nav link, About preview)
  if (
    anchor.classList.contains("masshaw-home-events-chip") ||
    /(?:^|\/)events(?:$|[?#])/i.test(href)
  ) {
    trackEvent("upcoming_events_cta_click", {
      cta_location: location,
      cta_label: label || "Upcoming events",
      destination_path: "/events",
    });
    return;
  }

  // 5. Social media profile clicks
  const network = classifySocialNetwork(href);
  if (network) {
    trackEvent("social_click", {
      network,
      account_label: label || network,
      cta_location: location,
      destination_url: href,
    });
  }
}

function handleFormFocus(event) {
  if (state.formStartedOnPage) return;
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const field = target.closest("input, textarea, select");
  const form = target.closest("form");
  if (!field || !form) return;
  if (window.location.pathname !== "/contact") return;

  state.formStartedOnPage = true;
  trackEvent("form_start", {
    form_id: "contact_enquiry",
    form_location: "/contact",
  });
}

// Called strictly when the contact enquiry API confirms HTTP 2xx success.
export function trackEnquirySuccess(form) {
  if (!isBrowser()) return;
  let categories = [];
  let hasEventDate = false;
  let hasBudget = false;

  try {
    const data = new FormData(form);
    categories = Array.from(data.keys())
      .filter((key) => key.startsWith("Event: "))
      .map((key) => String(data.get(key) ?? "").trim())
      .filter(Boolean);
    hasEventDate = Boolean(String(data.get("Event date") ?? "").trim());
    hasBudget = Boolean(String(data.get("Budget") ?? "").trim());
  } catch {
    // Emit confirmation even if FormData inspection fails; never attach PII.
  }

  trackEvent("generate_lead", {
    form_id: "contact_enquiry",
    form_location: "/contact",
    enquiry_category_count: categories.length,
    enquiry_categories: categories,
    has_event_date: hasEventDate,
    has_budget: hasBudget,
    submission_status: "confirmed",
  });
}

function getVideoId(video) {
  const src = video.currentSrc || video.getAttribute("src") || "";
  if (!src) return "unknown_video";
  try {
    const pathname = new URL(src, window.location.origin).pathname;
    return pathname.split("/").pop() || "unknown_video";
  } catch {
    return src.split("/").pop() || "unknown_video";
  }
}

function recordVideoMilestone(video, action, milestone) {
  const videoId = getVideoId(video);
  const key = `${videoId}::${milestone}`;
  let seen = state.videoMilestones.get(videoId);
  if (!seen) {
    seen = new Set();
    state.videoMilestones.set(videoId, seen);
  }
  if (seen.has(key)) return;
  seen.add(key);

  const playbackMode = video.autoplay && video.muted ? "autoplay_showcase" : "user_initiated";
  trackEvent("video_engagement", {
    video_id: videoId,
    video_action: action,
    video_percent: typeof milestone === "number" ? milestone : undefined,
    playback_mode: playbackMode,
    video_duration_s: Number.isFinite(video.duration) ? Math.round(video.duration) : undefined,
  });
}

function handleVideoEvent(event) {
  const video = event.target instanceof HTMLVideoElement ? event.target : null;
  if (!video) return;
  if (event.type === "play") {
    recordVideoMilestone(video, "play", "play");
    return;
  }
  if (event.type === "ended") {
    recordVideoMilestone(video, "complete", 100);
    return;
  }
  if (event.type === "timeupdate" && Number.isFinite(video.duration) && video.duration > 0) {
    const pct = (video.currentTime / video.duration) * 100;
    for (const mark of [25, 50, 75]) {
      if (pct >= mark) recordVideoMilestone(video, "progress", mark);
    }
  }
}

function observeEventCards() {
  if (!isBrowser() || typeof IntersectionObserver !== "function") return;
  const cards = document.querySelectorAll("[data-event-card][data-event-id]");
  if (!cards.length) return;

  if (!state.observer) {
    state.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
          const el = entry.target;
          const eventId = el.dataset.eventId;
          if (!eventId || state.viewedEvents.has(eventId)) continue;
          state.viewedEvents.add(eventId);
          state.observer.unobserve(el);

          trackEvent("view_event", {
            event_id: eventId,
            artist: el.dataset.eventArtist || undefined,
            tour: el.dataset.eventTour || undefined,
            city: el.dataset.eventCity || undefined,
            venue: el.dataset.eventVenue || undefined,
            event_status: el.dataset.eventStatus || undefined,
            masshaw_role: el.dataset.eventRole || undefined,
            card_location: el.dataset.eventCard || "events_page",
          });
        }
      },
      { threshold: [0.5] },
    );
  }

  for (const card of cards) {
    const id = card.dataset.eventId;
    if (id && !state.viewedEvents.has(id)) {
      state.observer.observe(card);
    }
  }
}

function patchHistoryNavigation() {
  const wrap = (methodName) => {
    const orig = window.history[methodName];
    if (typeof orig !== "function") return;
    window.history[methodName] = function wrappedHistoryMethod(...args) {
      const result = orig.apply(this, args);
      schedulePageView(methodName);
      return result;
    };
  };
  wrap("pushState");
  wrap("replaceState");
  window.addEventListener("popstate", () => schedulePageView("popstate"));
}

// Prepared consent controls for approval — NOT mounted automatically while
// ANALYTICS_CONFIG.consentBannerEnabled is false.
export function mountConsentControls() {
  if (!isBrowser() || !ANALYTICS_CONFIG.consentBannerEnabled) return null;
  if (!getValidatedProvider()) return null;
  if (getConsentState() !== "unset") return null;
  if (document.querySelector("[data-masshaw-consent]")) return null;

  const box = document.createElement("div");
  box.dataset.masshawConsent = "";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Analytics privacy preferences");
  box.style.cssText =
    "position:fixed;left:20px;bottom:20px;z-index:9999;max-width:340px;padding:16px 18px;border-radius:6px;background:rgba(18,22,18,.96);border:1px solid #454E42;color:#F5F5F3;font:400 13px/1.45 'Inter Display',sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.5);";

  const text = document.createElement("p");
  text.style.cssText = "margin:0 0 12px;";
  text.textContent = "Help us improve MASSHAW with privacy-first analytics (no ad tracking or personal data).";

  if (ANALYTICS_CONFIG.privacyPolicyUrl) {
    const link = document.createElement("a");
    link.href = ANALYTICS_CONFIG.privacyPolicyUrl;
    link.textContent = " Privacy policy";
    link.style.cssText = "color:#B2D96B;text-decoration:underline;";
    text.appendChild(link);
  }

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:10px;";

  const accept = document.createElement("button");
  accept.type = "button";
  accept.textContent = "Accept";
  accept.style.cssText =
    "min-height:36px;padding:0 14px;border-radius:4px;border:0;background:#B2D96B;color:#0B0D0A;font:500 13px/1 sans-serif;cursor:pointer;";
  accept.addEventListener("click", () => {
    setConsentState("granted");
    box.remove();
  });

  const decline = document.createElement("button");
  decline.type = "button";
  decline.textContent = "Decline";
  decline.style.cssText =
    "min-height:36px;padding:0 14px;border-radius:4px;border:1px solid #454E42;background:transparent;color:#F5F5F3;font:500 13px/1 sans-serif;cursor:pointer;";
  decline.addEventListener("click", () => {
    setConsentState("denied");
    box.remove();
  });

  actions.append(accept, decline);
  box.append(text, actions);
  document.body.appendChild(box);
  return box;
}

export function getConfigStatus() {
  const provider = getValidatedProvider();
  return {
    mode: ANALYTICS_CONFIG.mode,
    configured: Boolean(provider),
    providerId: provider ? provider.id : null,
    isProductionHost: isProductionHost(),
    consentState: getConsentState(),
    privacySignalDenied: getPrivacySignalDenied(),
    providerLoaded: state.providerLoaded,
    advertisingTagsAllowed: ANALYTICS_CONFIG.allowAdvertisingTags,
    consentBannerEnabled: ANALYTICS_CONFIG.consentBannerEnabled,
  };
}

export function initAnalytics() {
  if (!isBrowser() || state.initialized) return getConfigStatus();
  state.initialized = true;

  ensureDataLayer();
  // Consent Mode v2 default-denied signal BEFORE any potential tag load.
  const currentConsent = getConsentState();
  window.gtag("consent", "default", {
    analytics_storage: currentConsent === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });

  // Expose controlled helpers for verification & future consent settings UI.
  window.masshawConsent = {
    get: getConsentState,
    grant: () => setConsentState("granted"),
    deny: () => setConsentState("denied"),
    reset: resetConsentState,
  };
  window.masshawAnalytics = {
    trackEvent,
    trackEnquirySuccess,
    getConfigStatus,
    getQueuedEvents: () => state.queuedEvents.slice(),
  };

  maybeLoadProvider();
  patchHistoryNavigation();

  // Bind click on window (not document) so Framer's document.addEventListener
  // scheduler wrapper cannot defer event capture past full-page link navigation.
  window.addEventListener("click", handleClick, { capture: true, passive: true });
  document.addEventListener("focusin", handleFormFocus, { capture: true, passive: true });
  document.addEventListener("play", handleVideoEvent, { capture: true, passive: true });
  document.addEventListener("timeupdate", handleVideoEvent, { capture: true, passive: true });
  document.addEventListener("ended", handleVideoEvent, { capture: true, passive: true });

  // Watch DOM for async-rendered /events cards
  state.domObserver = new MutationObserver(() => observeEventCards());
  state.domObserver.observe(document.documentElement, { childList: true, subtree: true });

  trackPageView("initial_load");
  mountConsentControls();

  return getConfigStatus();
}
