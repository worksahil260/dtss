// The only place the application talks to Google Tag Manager.
//
// Everything goes through pushEvent(), so there is exactly one function to
// audit when someone asks "what are we sending to Google?" — and exactly one
// place that strips anything sensitive.
//
// SAFE WHEN GTM IS ABSENT. The container id is empty until one is issued, and
// plugins/gtm-plugin.js injects nothing without it — so window.dataLayer may
// not exist at all. Every function here is a no-op in that case rather than
// throwing. The same applies during build-time prerendering, where there is no
// window, and to visitors running an ad blocker, which is a large share of
// traffic and must never see a broken page because a tracker was missing.

// Keys that must never leave the browser, matched case-insensitively against
// every property name before a push. A deny-list rather than an allow-list is
// deliberate: an allow-list needs updating every time an event gains a field,
// and the failure mode of forgetting is that a token reaches a third party.
//
// Two separate concerns:
//
//   Credentials — a leak here is a security incident.
//   Personal data — sending it to Analytics breaches Google's own policy
//     (which can get a property suspended) as well as India's DPDP Act.
//
// Name matching is narrow on purpose: /name/ would also strip file_name,
// form_name and event_name, which are the GA4-conventional parameters we
// actually want, so only person-shaped name keys are listed.
const BLOCKED_KEYS = new RegExp(
  [
    // credentials
    "pass(word)?", "token", "secret", "auth", "credential", "otp",
    "cvv", "card", "aadhaar", "\\bpan\\b", "ssn", "session", "cookie", "jwt", "bearer",
    // personal data
    //
    // Matched as plain substrings, NOT with \b. Underscore counts as a word
    // character, so \bemail\b does not match "user_email" — the exact shape a
    // form field arrives in. None of these strings appear inside a legitimate
    // GA4 parameter name, so a substring match costs nothing.
    "email", "phone", "mobile", "address", "postcode", "pincode",
    // Short enough to collide with real words ("panel", "dobby"), so these two
    // stay anchored to a field boundary.
    "(^|_)pan($|_)", "(^|_)dob($|_)",
    "(first|last|full|user|customer|contact|person)_?name",
  ].join("|"),
  "i"
);

const scrub = (input, depth = 0) => {
  if (input === null || input === undefined) return input;
  if (depth > 4) return undefined; // runaway nesting; nothing useful that deep
  if (Array.isArray(input)) return input.map((v) => scrub(v, depth + 1));
  if (typeof input !== "object") return input;

  const out = {};
  for (const [key, value] of Object.entries(input)) {
    if (BLOCKED_KEYS.test(key)) continue;
    const cleaned = scrub(value, depth + 1);
    if (cleaned !== undefined) out[key] = cleaned;
  }
  return out;
};

// True once the container has actually been injected. Used only for the debug
// warning below — the push itself works regardless, because dataLayer is a
// plain array that GTM drains when it loads.
const hasContainer = () =>
  typeof window !== "undefined" && Array.isArray(window.dataLayer);

/**
 * Push an event to the dataLayer.
 *
 * @param {string} event   GA4-style event name: lower_snake_case.
 * @param {object} params  Additional parameters. Scrubbed before sending.
 */
export const pushEvent = (event, params = {}) => {
  if (typeof window === "undefined" || !event) return;

  // Created here as well as in the GTM snippet, so an event fired before the
  // container loads — or with no container at all — is still queued rather
  // than lost or thrown.
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({ event, ...scrub(params) });

  if (import.meta.env.DEV && !hasContainer()) {
    console.warn(`[gtm] "${event}" queued, but no container is configured (VITE_GTM_ID is empty)`);
  }
};

/**
 * Page view for a client-side route change.
 *
 * Fired as a custom `page_view` event rather than relying on GTM's automatic
 * one. The GA4 configuration tag must therefore have "Send a page view event
 * when this configuration loads" turned OFF — otherwise the first page of
 * every session is counted twice. docs/GTM-INTEGRATION.md has the exact steps.
 *
 * @param {{path: string, title: string, location: string}} page
 */
export const pushPageView = ({ path, title, location }) =>
  pushEvent("page_view", {
    page_path: path,
    page_title: title,
    page_location: location,
  });

// ---------------------------------------------------------------------------
// Named events
// ---------------------------------------------------------------------------
//
// Wrappers rather than raw pushEvent() calls at the call sites, so the event
// names and parameter shapes live together and cannot drift between the two
// places login is triggered, for example. GA4 reserves `login` and `logout`
// and expects a `method` parameter on them.

export const trackLogin = (method = "password") => pushEvent("login", { method });

export const trackLogout = () => pushEvent("logout");

/**
 * A call to action that leads somewhere commercially meaningful — the contact
 * form, WhatsApp, a phone number. Deliberately not wired to every button: an
 * event on every click is noise that makes the real signals harder to find.
 *
 * @param {string} label     the button's visible text
 * @param {string} location  where on the site it was clicked
 * @param {string} [destination]
 */
export const trackCtaClick = (label, location, destination) =>
  pushEvent("cta_click", {
    cta_label: label,
    cta_location: location,
    ...(destination ? { cta_destination: destination } : {}),
  });

/**
 * GA4's conventional event for a click leaving the site.
 *
 * CURRENTLY UNUSED, AND THAT IS DELIBERATE. GA4's Enhanced Measurement already
 * fires `click` for outbound links automatically and is enabled by default, so
 * calling this as well counts the same click twice. It is kept for the case
 * where Enhanced Measurement is turned off, or for an outbound link that needs
 * parameters Enhanced Measurement does not capture.
 *
 * Before using it, check GA4 → Admin → Data streams → Enhanced measurement.
 */
export const trackOutboundClick = (url, label) =>
  pushEvent("click", { link_url: url, link_text: label, outbound: true });

/** GA4's conventional event for a file download. */
export const trackFileDownload = (fileName, fileExtension, linkUrl) =>
  pushEvent("file_download", {
    file_name: fileName,
    file_extension: fileExtension,
    link_url: linkUrl,
  });

/**
 * GA4's conventional event for a completed lead form.
 *
 * FIRED IN THE SUCCESS BRANCH ONLY — after the API has accepted and stored the
 * submission, never on submit. A conversion recorded for a request that failed
 * is worse than no conversion at all: ad spend optimised against it is being
 * optimised against enquiries that were never received.
 *
 * No field values are passed. The scrub in pushEvent() would strip the name,
 * email and phone anyway, and GA4 has no business holding them — `form_name`
 * is enough to tell the three forms apart in reports.
 *
 * @param {string} formName  which form: contact_enquiry | report_download |
 *                           resume_application
 */
export const trackGenerateLead = (formName) =>
  pushEvent("generate_lead", { form_name: formName });

export default {
  pushEvent,
  pushPageView,
  trackLogin,
  trackLogout,
  trackCtaClick,
  trackGenerateLead,
};
