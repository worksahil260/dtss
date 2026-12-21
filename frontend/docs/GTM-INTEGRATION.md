# Google Tag Manager integration

Status: **live in staging and production builds.** `VITE_GTM_ID` is
`GTM-PN2M6XP7` in `.env.staging` and `.env.production`, and empty in
`.env.development` — so `npm run dev` injects no GTM markup and sends nothing
to Google. The container itself still needs its GA4 tag and triggers built
inside GTM before anything reaches Analytics; see §5 and §9.

---

## 1. Files changed

### Added

| File | What it does |
|---|---|
| `plugins/gtm-plugin.js` | Injects the GTM head script and body noscript at build time — only when a container ID is set |
| `src/utils/gtm.js` | The only module that touches `dataLayer`. Event helpers + the scrub that strips credentials and personal data |
| `src/utils/consent.js` | Consent Mode v2 plumbing. **Switched off** — see §8 |
| `src/hooks/use-page-view-tracking.js` | Fires `page_view` on client-side route changes |
| `docs/GTM-INTEGRATION.md` | This file |

### Modified

| File | Change |
|---|---|
| `vite.config.js` | Registers `gtmPlugin` |
| `.env.development`, `.env.staging`, `.env.production`, `.env.example` | `VITE_GTM_ID` (empty) |
| `src/layouts/site-layout.jsx` | Calls `usePageViewTracking()` |
| `src/layouts/auth-layout.jsx` | Same, for login/register |
| `src/pages/auth/login.jsx` | `trackLogin()` after `unwrap()` succeeds |
| `src/admin/layout/admin-layout.jsx` | `trackLogout()` after the thunk resolves |
| `src/components/common/cta-button.jsx` | `cta_click` for every CTA, from one place |
| `src/components/common/audit-tab.jsx` | `cta_click` for the sticky tab |
| `src/components/common/whatsapp-button.jsx` | `cta_click` for the WhatsApp button |

No business logic, routing, authentication or API code was changed. No
dependencies were added — GTM loads from its own CDN.

---

## 2. How it was integrated

**The snippets come from a Vite plugin, not from `index.html`.** The container
ID is an environment variable and is empty until one is issued. Vite's
`%VITE_GTM_ID%` substitution would happily write the snippet with an empty ID,
producing a request to `googletagmanager.com/gtm.js?id=` and a `<noscript>`
iframe pointing at a 404. The plugin injects nothing instead, which is the only
honest representation of "not set up yet". A malformed ID logs a build warning
rather than failing silently.

Because `index.html` is the template every prerendered page is built from, both
snippets land in **all 47 static pages** automatically — verified.

**Head script** is injected `head-prepend`, i.e. the first thing in `<head>`, as
GTM documents. **Noscript iframe** is injected `body-prepend`, immediately after
`<body>`. The noscript is not dead weight here: the site is prerendered, so a
visitor with JavaScript disabled still gets a readable page.

---

## 3. Configuring the container ID

```bash
# .env.production
VITE_GTM_ID=GTM-ABC1234
```

Then rebuild. Same key exists in `.env.development` and `.env.staging`.

Leave it empty anywhere you don't want tracking — staging, for instance, if you
would rather not mix test traffic into production reporting.

| File | Build | Suggested |
|---|---|---|
| `.env.development` | `npm run dev` | empty |
| `.env.staging` | `npm run build:staging` | empty, or a separate test container |
| `.env.production` | `npm run build:production` | the real container |

> Vite reads `.env` plus `.env.<mode>` only. `.env.staging` is **not** loaded in
> dev — if you want GTM locally, set it in `.env.development`.

---

## 4. Events tracked

All names are GA4 conventions (`lower_snake_case`).

| Event | When | Parameters |
|---|---|---|
| `page_view` | Initial load and every route change | `page_path`, `page_title`, `page_location` |
| `login` | **After** the API accepts the login | `method` |
| `logout` | After the logout thunk resolves | — |
| `cta_click` | Any `CtaButton` click, plus the sticky audit tab | `cta_label`, `cta_location`, `cta_destination` |
| `cta_click` | WhatsApp floating button | `cta_label: "WhatsApp chat"`, `cta_location`, `cta_destination: "whatsapp"` |
| `generate_lead` | **After** the API stores a contact enquiry, report-download or resume application | `form_name` |
| `file_download` | Helper ready; wire when gated downloads go live | `file_name`, `file_extension`, `link_url` |

### Why WhatsApp is a `cta_click` and not an outbound `click`

GA4's Enhanced Measurement fires `click` for outbound links on its own, and is
on by default — sending our own would count every WhatsApp tap twice. It also
competes with "Book a free facility audit" for the same intent, so it belongs
in the same report rather than in a separate outbound-links list.

`trackOutboundClick()` remains in `src/utils/gtm.js`, unused, for the case
where Enhanced Measurement is switched off. Check **GA4 → Admin → Data streams
→ Enhanced measurement** before calling it.

### `generate_lead` — live, success branch only

The three public forms now post to the Phase 2 API, so the conversion is real:

| `form_name` | Form | Endpoint |
|---|---|---|
| `contact_enquiry` | Contact section (`/` and `/contact`) | `POST /enquiries` |
| `report_download` | Gated ESG report (`/ifm/esg`) | `POST /report-downloads` |
| `resume_application` | Resume upload (`/careers/apply`) | `POST /applications` |

**It fires only after the API has accepted and stored the submission** — never
on click, never on a validation failure, never when the API is unreachable.
Verified all three ways: a server rejection and a transport failure both leave
`cta_click` as the only new event in the dataLayer.

No field values are sent. `form_name` is the whole payload; the scrub below
would strip the name, email and phone in any case.

> `cta_click` also fires on every submit, from `CtaButton`. That is intended —
> it measures the button, `generate_lead` measures the outcome, and the gap
> between the two counts is the form's failure rate. The pending label
> ("Sending…") is excluded via `track={false}` so one button cannot appear
> under two names.

### What is never sent

`pushEvent()` scrubs every payload recursively before it reaches `dataLayer`:

- **Credentials** — password, token, secret, auth, credential, otp, jwt, bearer, session, cookie, card, cvv, aadhaar, pan, ssn
- **Personal data** — email, phone, mobile, address, postcode, pincode, dob, and person-shaped name fields

Verified both ways: nothing on that list leaks (including nested objects and
`user_email`-style keys), and the GA4 parameters we rely on — `file_name`,
`form_name`, `page_title` — all survive.

---

## 5. Configuring GA4 inside GTM

**The GA4 Measurement ID is not in the codebase, by design.** It belongs in
GTM, so it can be changed without a deploy.

1. **Admin → Variables → New** → *Google Tag: Configuration settings*
   Add `measurement_id` = `G-XXXXXXXXXX`.

2. **Tags → New** → *Google Tag*
   - Tag ID: your `G-XXXXXXXXXX`
   - Trigger: **Initialization — All Pages**
   - ⚠️ **Under Configuration settings, set `send_page_view` to `false`.**

   This is the step that prevents double counting. The Google Tag sends a page
   view on load by default; this app sends its own `page_view` on every route
   change *including the first*. Leave it on and the first page of every session
   is counted twice.

3. **Triggers → New** → *Custom Event*, event name `page_view`. Name it
   "CE - page_view".

4. **Tags → New** → *Google Analytics: GA4 Event*
   - Event name: `page_view`
   - Parameters: `page_path`, `page_title`, `page_location` → from Data Layer
     Variables of the same names
   - Trigger: "CE - page_view"

5. Repeat step 3–4 for each custom event: `login`, `logout`, `cta_click`,
   `generate_lead`, `file_download`. Create a Data Layer Variable for each
   parameter you want in reports — `form_name` for `generate_lead`.

   Note there is no `click` trigger to create — outbound clicks are left to
   GA4's Enhanced Measurement, see §4.

6. In **GA4 → Admin → Custom definitions**, register `cta_label`,
   `cta_location` etc. as custom dimensions, or they will not appear in
   reports even though they are being received.

---

## 6. Testing

### GTM Preview

1. GTM → **Preview**, enter the site URL.
2. Tag Assistant opens the site in a new tab and connects.
3. Click through: the left panel lists events as they fire.

What to check:

- `page_view` fires **once** on load.
- Navigating between pages fires exactly one more each time.
- Clicking a `#form` CTA does **not** fire a second `page_view` (a hash change
  is not a page change — guarded in the hook).
- The `page_title` matches the page you are **on**, not the previous one.
- `cta_click` carries the button's label.
- Expand any event → *Data Layer* tab → confirm no email, phone or token.

### Browser console, without GTM Preview

```js
window.dataLayer.filter(e => e.event)
```

### GA4 DebugView

GA4 → Admin → DebugView shows events arriving in real time while Preview is
connected. This is where you confirm GA4 itself received them, not just GTM.

---

## 7. Publishing

1. Finish testing in Preview.
2. **Submit** → name the version (e.g. "GA4 + SPA page views + CTA events") →
   **Publish**.
3. Confirm in GA4 Realtime that events arrive from the live site.

Rollback: Versions → pick the previous version → **Publish**.

---

## 8. Consent — plumbing only, not enabled

`src/utils/consent.js` contains full Consent Mode v2 handling with
`CONSENT_REQUIRED = false`. Nothing in it runs today; GTM fires as soon as the
page loads, exactly as before.

**This needs a decision before it ships.** The site's own cookie policy already
promises visitors control over "performance and analytics cookies" and names
Meta, LinkedIn and YouTube — a promise the site does not currently keep. India's
DPDP Act expects the same.

To enable:

1. Set `CONSENT_REQUIRED = true`.
2. Build a banner calling `grantConsent()` / `denyConsent()`.
3. Call `initConsent()` early in `src/main.jsx`.

Steps 1 and 3 take minutes. Step 2 is the real work, and it is a design and
legal decision rather than a technical one. Turning the flag on **without** a
banner would default every signal to denied and silently stop all analytics.

---

## 9. Still to do manually

| | Where |
|---|---|
| Create the GTM container, get the ID | tagmanager.google.com |
| Put the ID in `.env.production` | this repo |
| Create the GA4 property, get `G-XXXXXXXXXX` | analytics.google.com |
| Build the GA4 tag with `send_page_view: false` | GTM — §5 |
| Create triggers + event tags | GTM — §5 |
| Register custom dimensions | GA4 Admin |
| Mark `generate_lead` as a key event (conversion) | GA4 Admin |
| Decide on consent | §8 |
