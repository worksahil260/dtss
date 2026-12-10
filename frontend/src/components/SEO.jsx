import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo, siteConfig } from "@/config/seo-data";

// Per-page document head.
//
// Rendered once from each layout. It resolves everything from the current
// route via seo-data.js, so no page passes its own title or description and
// the copy can never drift between a page and its search snippet.
//
//   <SEO />                                   // resolve from the route
//   <SEO path="/blogs/my-post" />             // force a route
//   <SEO title="…" description="…" />         // override a field
//
// ---------------------------------------------------------------------------
// WHY THIS UPDATES THE DOM INSTEAD OF RENDERING TAGS
// ---------------------------------------------------------------------------
//
// Two facts decide the design, and together they rule out both obvious
// approaches.
//
// 1. Every route already ships a complete, correct <head>. src/prerender.jsx
//    writes one HTML file per route at build time, because social crawlers
//    never run JavaScript. So by the time this component mounts, the document
//    already has a <title>, a description, the og: block and the JSON-LD.
//
// 2. React 19 hoists <title>/<meta>/<link> rendered anywhere in the tree into
//    <head> — but it ADDS them. It does not reconcile with tags it did not
//    render. Rendering them here would leave two of everything, and since
//    document.title reflects the FIRST <title> in the document, a client-side
//    navigation would keep showing the previous page's title.
//
// react-helmet-async does not solve this either. On React 19 it documents
// itself as a transparent passthrough whose server context is never filled in
// — no deduplication against foreign tags, and nothing for the prerenderer to
// read. It was removed rather than kept as a no-op dependency.
//
// So: upsert by selector. Each tag is found and updated if it exists, created
// only if it does not. That is idempotent, survives client-side navigation,
// and leaves the prerendered head authoritative for every crawler that never
// gets this far.

// Find a tag by its identifying attribute and update it, or create it. The
// selector is what makes this an update rather than an append.
const upsertMeta = (attr, key, content) => {
  if (content == null || content === "") return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel, href) => {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

// JSON-LD is replaced wholesale rather than patched: the payload is a single
// serialised blob, and the tag is tagged with data-seo so this only ever
// touches the one it owns.
const upsertJsonLd = (payload) => {
  const existing = document.head.querySelector('script[type="application/ld+json"][data-seo]');
  if (!payload) {
    existing?.remove();
    return;
  }
  const el = existing || document.createElement("script");
  if (!existing) {
    el.type = "application/ld+json";
    el.setAttribute("data-seo", "");
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(payload);
};

const SEO = ({ path, title, description, keywords, image, type, robots, noJsonLd = false }) => {
  const location = useLocation();
  const routePath = path ?? location.pathname;

  useEffect(() => {
    const seo = getSeo(routePath);

    // Explicit props win over the resolved values — used sparingly, for a page
    // whose title is only knowable at runtime.
    const r = {
      ...seo,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(keywords ? { keywords } : {}),
      ...(image ? { image } : {}),
      ...(type ? { type } : {}),
      ...(robots ? { robots } : {}),
    };

    document.title = r.title;

    upsertMeta("name", "description", r.description);
    upsertMeta("name", "keywords", r.keywords);
    upsertMeta("name", "robots", r.robots);

    // The canonical is what stops the same page ranking twice under different
    // URLs — with and without a trailing slash, or with a utm_ query string
    // hanging off it. Absolute, because a relative canonical is ignored
    // outright by several crawlers.
    upsertLink("canonical", r.canonical);

    // Open Graph — Facebook, LinkedIn, WhatsApp, Slack, iMessage. None of them
    // run JavaScript, so what they actually read is the prerendered copy of
    // these tags; these updates keep the live document honest for anything
    // that inspects it after a client-side navigation.
    upsertMeta("property", "og:site_name", siteConfig.name);
    upsertMeta("property", "og:locale", siteConfig.locale);
    upsertMeta("property", "og:type", r.type);
    upsertMeta("property", "og:title", r.title);
    upsertMeta("property", "og:description", r.description);
    upsertMeta("property", "og:url", r.url);
    upsertMeta("property", "og:image", r.image);
    upsertMeta("property", "og:image:alt", r.title);

    // Twitter/X falls back to og: tags but prefers its own, and the card type
    // has no og: equivalent — without it the image renders as a small square
    // thumbnail instead of a wide banner.
    upsertMeta("name", "twitter:card", siteConfig.twitterCard);
    upsertMeta("name", "twitter:title", r.title);
    upsertMeta("name", "twitter:description", r.description);
    upsertMeta("name", "twitter:image", r.image);

    // Organization and WebSite on the homepage, Service on service and
    // industry pages, Article on blogs and case studies, and a BreadcrumbList
    // wherever the page sits below the root — the last is what turns the grey
    // URL line in a result into "dtss.in › Services › Payroll Services".
    upsertJsonLd(noJsonLd ? null : r.jsonLd);
  }, [routePath, title, description, keywords, image, type, robots, noJsonLd]);

  return null;
};

export default SEO;
