// Cookie consent, in one place.
//
// ---------------------------------------------------------------------------
// STATUS: PLUMBING ONLY — NOT ENABLED
// ---------------------------------------------------------------------------
//
// CONSENT_REQUIRED is false, so nothing in this file changes how the site
// behaves today: GTM loads and fires as soon as the page does. The module
// exists so that turning consent on later is a one-line change here plus a
// banner component, rather than a change that reaches into GTM setup, the
// tracking utility and every page.
//
// This is deliberately not switched on without the client's decision. Flipping
// it to true with no banner built would set Consent Mode defaults to "denied"
// and silently stop all analytics, which is worse than the current state.
//
// WHAT NEEDS TO HAPPEN TO ENABLE IT
//
//   1. Set CONSENT_REQUIRED to true below.
//   2. Build a banner that calls grantConsent() / denyConsent() on choice.
//   3. In GTM, confirm the GA4 tag respects Consent Mode (it does by default
//      for analytics_storage).
//
// Steps 1 and 3 are minutes of work. Step 2 is the real one, and it is a
// design and legal decision rather than a technical one — the site's own
// cookie policy already promises visitors this control, and India's DPDP Act
// expects it, so it is worth doing properly rather than quickly.

// The single switch. See above before changing it.
export const CONSENT_REQUIRED = false;

const STORAGE_KEY = "dtss.consent";

// Google Consent Mode v2 signals. The two *_storage pairs added in v2
// (ad_user_data, ad_personalization) are required for Google Ads features and
// are listed here so enabling consent later does not mean rediscovering them.
const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
};

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
};

// Consent Mode reads from window.dataLayer, the same queue GTM uses, so this
// works whether or not the container has finished loading.
//
// The array shape is required: gtag('consent', ...) serialises to
// dataLayer.push(['consent', mode, state]), and pushing an object instead is
// silently ignored by Consent Mode.
const pushConsent = (mode, state) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["consent", mode, state]);
};

// What the visitor chose last time, if anything.
export const getStoredConsent = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === "granted" || raw === "denied" ? raw : null;
  } catch {
    // Private mode, or storage blocked. Treat as "not asked yet" rather than
    // throwing — a consent check must never be able to break the page.
    return null;
  }
};

const store = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* nothing to do; the choice simply will not persist */
  }
};

// Called once, as early as possible, before GTM fires anything.
export const initConsent = () => {
  if (!CONSENT_REQUIRED) return;

  const stored = getStoredConsent();
  // Default denied until the visitor says otherwise. Consent Mode still lets
  // Google model conversions from the denied state, so this is not the same as
  // sending nothing.
  pushConsent("default", stored === "granted" ? GRANTED : DENIED);
};

export const grantConsent = () => {
  if (!CONSENT_REQUIRED) return;
  store("granted");
  pushConsent("update", GRANTED);
};

export const denyConsent = () => {
  if (!CONSENT_REQUIRED) return;
  store("denied");
  pushConsent("update", DENIED);
};

// Whether a banner should be shown. False while consent is off, so a banner
// added later cannot appear before the switch is flipped.
export const shouldAskForConsent = () => CONSENT_REQUIRED && getStoredConsent() === null;

export default { CONSENT_REQUIRED, initConsent, grantConsent, denyConsent, shouldAskForConsent };
