import { A as React } from "./vendor/react.CH8lQWY-.mjs";
import {
  EVENT_STATUS_LABELS,
  getActiveEvents,
  getFeaturedEvent,
  getTourGroups,
  hasLiveNowEvent,
} from "./events-data.mjs";

const PAGE_TITLE = "Upcoming Events & Live Concerts | MASSHAW LIVE";

function BeamCta({ href, label = "Book tickets", external = true, ariaLabel, eventMeta, ctaLocation }) {
  const { createElement: h } = React;
  const props = {
    className: "masshaw-beam-cta",
    href,
    "aria-label": ariaLabel || label,
    ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
    ...(ctaLocation ? { "data-cta-location": ctaLocation } : {}),
    ...(eventMeta
      ? {
          "data-event-id": eventMeta.id,
          "data-event-artist": eventMeta.artist,
          "data-event-city": eventMeta.city,
          "data-event-venue": eventMeta.venue || "",
          "data-booking-provider": eventMeta.bookingProvider || "",
          "data-event-status": eventMeta.computedStatus || eventMeta.status || "",
        }
      : {}),
  };
  return h(
    "a",
    props,
    h("span", { className: "masshaw-beam-cta-beam", "aria-hidden": true }),
    h(
      "span",
      { className: "masshaw-beam-cta-face" },
      h("span", null, label),
      external && h("span", { className: "masshaw-beam-cta-arrow", "aria-hidden": true }, "↗"),
    ),
  );
}

function StatusBadge({ status }) {
  const { createElement: h } = React;
  const label = EVENT_STATUS_LABELS[status] || "Upcoming";
  return h("span", { className: "masshaw-event-status", "data-status": status }, label);
}

function EventsPage() {
  const { createElement: h, useEffect, useState } = React;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    document.title = PAGE_TITLE;
    const sync = () => setNow(Date.now());
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("focus", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);

  const active = getActiveEvents(now);
  const featured = getFeaturedEvent(now);
  const { tourGroups, announced } = getTourGroups(now);
  const liveNow = hasLiveNowEvent(now);

  return h(
    "main",
    { className: "masshaw-events-page", "data-masshaw-events": "" },
    // Restrained editorial intro
    h(
      "section",
      { className: "masshaw-events-intro", "aria-labelledby": "masshaw-events-heading" },
      h(
        "div",
        { className: "masshaw-events-shell" },
        h(
          "div",
          { className: "masshaw-events-intro-row" },
          h(
            "div",
            { className: "masshaw-events-intro-copy" },
            h(
              "p",
              { className: "masshaw-events-eyebrow" },
              active.length > 0 && h("span", { className: "masshaw-live-dot", "aria-hidden": true }),
              h("span", null, liveNow ? "Live now" : active.length > 0 ? "Upcoming" : "Schedule"),
            ),
            h("h1", { id: "masshaw-events-heading", className: "masshaw-events-h1" }, "What’s next."),
            h(
              "p",
              { className: "masshaw-events-lead" },
              "Discover upcoming concerts, live performances and entertainment experiences.",
            ),
          ),
          h(
            "a",
            { className: "masshaw-events-subtle-link", href: "/work" },
            h("span", null, "View past work"),
            h("span", { className: "masshaw-events-subtle-arrow", "aria-hidden": true }, "→"),
          ),
        ),
      ),
    ),

    // Empty state when no confirmed upcoming events remain
    active.length === 0 &&
      h(
        "section",
        { className: "masshaw-events-shell" },
        h(
          "div",
          { className: "masshaw-events-empty" },
          h("h2", null, "No upcoming dates announced right now."),
          h(
            "p",
            null,
            "New concerts and live collaborations will be listed here once dates and official booking details are confirmed.",
          ),
          h(BeamCta, { href: "/work", label: "View past work", external: false }),
        ),
      ),

    // Featured upcoming concert
    featured &&
      h(
        "section",
        {
          className: "masshaw-events-featured",
          "aria-labelledby": "masshaw-featured-event-heading",
          "data-event-card": "featured",
          "data-event-id": featured.id,
          "data-event-artist": featured.artist,
          "data-event-tour": featured.tour || "",
          "data-event-city": featured.city,
          "data-event-venue": featured.venue || "",
          "data-event-status": featured.computedStatus || featured.status || "",
          "data-event-role": featured.masshawRole || "",
        },
        h(
          "div",
          { className: "masshaw-events-shell" },
          h(
            "div",
            { className: "masshaw-events-featured-grid" },
            h(
              "figure",
              { className: "masshaw-events-featured-media" },
              h("img", {
                src: featured.poster.src,
                srcSet: featured.poster.srcSet,
                sizes: "(max-width: 960px) calc(100vw - 40px), min(38vw, 470px)",
                width: featured.poster.width,
                height: featured.poster.height,
                alt: featured.poster.alt,
                decoding: "async",
                fetchPriority: "high",
              }),
            ),
            h(
              "div",
              { className: "masshaw-events-featured-body" },
              h(
                "div",
                { className: "masshaw-events-featured-meta-top" },
                h("span", { className: "masshaw-events-kicker" }, "Featured concert"),
                h(StatusBadge, { status: featured.computedStatus }),
              ),
              h(
                "div",
                { className: "masshaw-events-featured-titles" },
                h("h2", { id: "masshaw-featured-event-heading", className: "masshaw-events-featured-artist" }, featured.artist),
                featured.tour && h("p", { className: "masshaw-events-featured-tour" }, featured.tour),
              ),
              featured.startDate &&
                h(
                  "time",
                  { className: "masshaw-events-featured-date-block", dateTime: featured.startDate },
                  h("span", { className: "masshaw-events-featured-day" }, featured.day),
                  h("span", { className: "masshaw-events-featured-month" }, featured.monthYear),
                ),
              h(
                "div",
                { className: "masshaw-events-featured-details" },
                h(
                  "p",
                  { className: "masshaw-events-featured-venue" },
                  featured.venue ? `${featured.venue}, ${featured.city}` : featured.city,
                ),
                featured.masshawRole &&
                  h(
                    "p",
                    { className: "masshaw-events-featured-role" },
                    "MASSHAW role: ",
                    h("strong", null, featured.masshawRole),
                  ),
                featured.organizer &&
                  h(
                    "p",
                    { className: "masshaw-events-featured-role" },
                    "Organised by ",
                    h("strong", null, featured.organizer),
                  ),
              ),
              featured.bookingUrl &&
                featured.computedStatus !== "sold-out" &&
                featured.computedStatus !== "postponed" &&
                h(
                  "div",
                  { className: "masshaw-events-featured-actions" },
                  h(BeamCta, {
                    href: featured.bookingUrl,
                    label: "Book tickets",
                    external: true,
                    eventMeta: featured,
                    ctaLocation: "events_featured",
                    ariaLabel: `Book tickets for ${featured.title} on ${featured.bookingProvider || "official ticketing site"} (opens in a new tab)`,
                  }),
                  featured.bookingProvider &&
                    h(
                      "span",
                      { className: "masshaw-events-booking-note" },
                      `Official tickets on ${featured.bookingProvider}`,
                    ),
                ),
            ),
          ),
        ),
      ),

    // Multi-city tour schedules grouped under one heading per artist/tour
    tourGroups.map((group) =>
      h(
        "section",
        {
          key: group.key,
          className: "masshaw-events-tour-section",
          "aria-labelledby": `tour-${group.key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
        },
        h(
          "div",
          { className: "masshaw-events-shell" },
          h(
            "header",
            { className: "masshaw-events-tour-head" },
            h(
              "div",
              null,
              h(
                "h2",
                {
                  id: `tour-${group.key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
                  className: "masshaw-events-tour-artist",
                },
                group.artist,
              ),
              group.tour && h("p", { className: "masshaw-events-tour-title" }, group.tour),
            ),
            h(
              "span",
              { className: "masshaw-events-booking-note" },
              `${group.events.length} ${group.events.length === 1 ? "confirmed date" : "confirmed dates"}`,
            ),
          ),
          h(
            "ul",
            { className: "masshaw-events-tour-list" },
            group.events.map((ev) =>
              h(
                "li",
                {
                  key: ev.id,
                  className: "masshaw-events-row",
                  "data-event-card": "tour_row",
                  "data-event-id": ev.id,
                  "data-event-artist": ev.artist,
                  "data-event-tour": ev.tour || "",
                  "data-event-city": ev.city,
                  "data-event-venue": ev.venue || "",
                  "data-event-status": ev.computedStatus || ev.status || "",
                  "data-event-role": ev.masshawRole || "",
                },
                h(
                  "time",
                  { className: "masshaw-events-row-date", dateTime: ev.startDate || void 0 },
                  h("span", { className: "masshaw-events-row-day" }, ev.day),
                  h("span", { className: "masshaw-events-row-month" }, ev.monthYear),
                ),
                h(
                  "figure",
                  { className: "masshaw-events-row-poster" },
                  h("img", {
                    src: ev.poster.src,
                    srcSet: ev.poster.srcSet,
                    sizes: "(max-width: 809px) 76px, (max-width: 960px) 78px, 96px",
                    width: ev.poster.width,
                    height: ev.poster.height,
                    alt: ev.poster.alt,
                    loading: "lazy",
                    decoding: "async",
                  }),
                ),
                h(
                  "div",
                  { className: "masshaw-events-row-info" },
                  h(
                    "div",
                    { className: "masshaw-events-row-city-line" },
                    h("span", { className: "masshaw-events-row-city" }, ev.city),
                    h(StatusBadge, { status: ev.computedStatus }),
                  ),
                  ev.venue && h("p", { className: "masshaw-events-row-venue" }, ev.venue),
                  ev.masshawRole && h("p", { className: "masshaw-events-row-role" }, ev.masshawRole),
                ),
                h(
                  "div",
                  { className: "masshaw-events-row-action" },
                  ev.bookingUrl &&
                    ev.computedStatus !== "sold-out" &&
                    ev.computedStatus !== "postponed"
                    ? h(BeamCta, {
                        href: ev.bookingUrl,
                        label: "Book tickets",
                        external: true,
                        eventMeta: ev,
                        ctaLocation: "events_tour_list",
                        ariaLabel: `Book tickets for ${ev.title} on ${ev.bookingProvider || "official ticketing site"} (opens in a new tab)`,
                      })
                    : h(StatusBadge, { status: ev.computedStatus }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),

    // Confirmed announcements without published dates yet
    announced.length > 0 &&
      h(
        "section",
        { className: "masshaw-events-announced", "aria-labelledby": "masshaw-announced-heading" },
        h(
          "div",
          { className: "masshaw-events-shell" },
          h("h2", { id: "masshaw-announced-heading", className: "masshaw-events-section-label" }, "Also announced"),
          h(
            "ul",
            { className: "masshaw-events-tour-list" },
            announced.map((ev) =>
              h(
                "li",
                {
                  key: ev.id,
                  className: ev.poster
                    ? "masshaw-events-row"
                    : "masshaw-events-row masshaw-events-row-textonly",
                  "data-event-card": "announced",
                  "data-event-id": ev.id,
                  "data-event-artist": ev.artist,
                  "data-event-tour": ev.tour || "",
                  "data-event-city": ev.city,
                  "data-event-venue": ev.venue || "",
                  "data-event-status": ev.computedStatus || ev.status || "",
                  "data-event-role": ev.masshawRole || "",
                },
                h(
                  "div",
                  { className: "masshaw-events-row-date" },
                  h("span", { className: "masshaw-events-row-day" }, ev.day),
                  h("span", { className: "masshaw-events-row-month" }, ev.monthYear),
                ),
                ev.poster &&
                  h(
                    "div",
                    { className: "masshaw-events-row-media" },
                    h(
                      "figure",
                      { className: "masshaw-events-row-poster" },
                      h("img", {
                        src: ev.poster.src,
                        srcSet: ev.poster.srcSet,
                        sizes: "(max-width: 809px) 76px, (max-width: 960px) 78px, 96px",
                        width: ev.poster.width,
                        height: ev.poster.height,
                        alt: ev.poster.alt,
                        loading: "lazy",
                        decoding: "async",
                      }),
                    ),
                    ev.poster.caption &&
                      h("p", { className: "masshaw-events-row-poster-caption" }, ev.poster.caption),
                  ),
                h(
                  "div",
                  { className: "masshaw-events-row-info" },
                  h(
                    "div",
                    { className: "masshaw-events-row-city-line" },
                    h("span", { className: "masshaw-events-row-city" }, ev.title),
                    h(StatusBadge, { status: ev.computedStatus }),
                  ),
                  h("p", { className: "masshaw-events-row-venue" }, `${ev.displayDate} · Exact date and venue to be announced`),
                  ev.pastCredit && h("p", { className: "masshaw-events-row-role" }, ev.pastCredit),
                ),
                h(
                  "div",
                  { className: "masshaw-events-row-action" },
                  ev.officialSourceUrl
                    ? h(
                        "a",
                        {
                          className: "masshaw-events-subtle-link",
                          href: ev.officialSourceUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": `Visit official site for ${ev.title} (opens in a new tab)`,
                        },
                        h("span", null, "Official site"),
                        h("span", { className: "masshaw-events-subtle-arrow", "aria-hidden": true }, "↗"),
                      )
                    : h(StatusBadge, { status: ev.computedStatus }),
                ),
              ),
            ),
          ),
        ),
      ),

    // Bridge back to historical portfolio (/work)
    h(
      "section",
      { className: "masshaw-events-work-bridge", "aria-label": "Past work" },
      h(
        "div",
        { className: "masshaw-events-shell" },
        h(
          "a",
          { className: "masshaw-events-work-cta", href: "/work" },
          h("span", null, "View past work"),
          h("span", { className: "masshaw-events-work-cta-arrow", "aria-hidden": true }, "↗"),
        ),
      ),
    ),
  );
}

export default EventsPage;
