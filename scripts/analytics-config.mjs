// Centralized analytics & tag configuration for MASSHAW Events & Advertising LLP.
//
// IMPORTANT:
// - Do NOT commit fabricated IDs. Leave mode as "none" until the owner approves
//   a production container/measurement ID and privacy disclosure.
// - Choose EXACTLY ONE mode ("gtm" OR "ga4") to prevent duplicate Google tags.
//   Recommended: "gtm" once the GTM container is approved and publishes GA4 only.
// - Advertising, remarketing, and third-party pixels remain disabled by default.

export const ANALYTICS_CONFIG = Object.freeze({
  productionDomain: "https://masshaw.com",
  productionHosts: ["masshaw.com", "www.masshaw.com"],

  // "none" | "gtm" | "ga4" (mutually exclusive — never load both simultaneously)
  mode: "none",

  // Replace with approved production IDs only after owner sign-off:
  gtmContainerId: "", // e.g. "GTM-XXXXXXX"
  ga4MeasurementId: "", // e.g. "G-XXXXXXXXXX"

  // Privacy & consent defaults (Google Consent Mode v2)
  consentRequired: true,
  consentStorageKey: "masshaw_analytics_consent_v1",
  allowAdvertisingTags: false,
  respectGlobalPrivacyControl: true,
  respectDoNotTrack: true,

  // Keep false until approved tracking IDs + privacy policy URL exist so the
  // approved visual layout stays untouched prior to launch approval.
  consentBannerEnabled: false,
  privacyPolicyUrl: null,

  // Optional debug logging (also enabled locally via ?analytics_debug=1)
  debugLog: false,
});
