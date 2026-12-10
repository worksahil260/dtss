import { StrictMode } from "react";
import { prerender as reactPrerender } from "react-dom/static";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

import publicRoutes from "./routes/public-routes";
import { getPrerenderRoutes, getSeo, siteConfig } from "./config/seo-data";

// BUILD-TIME PRERENDERING
//
// vite-prerender-plugin calls prerender() once per route and writes the result
// to a real .html file — dist/services/payroll-services/index.html and so on.
//
// This exists because of one fact: Facebook, LinkedIn, WhatsApp, X, Slack and
// iMessage fetch a URL and read the raw HTML without ever running JavaScript.
// On a client-rendered SPA they see the empty index.html shell, so every
// shared link previews as the shell's title with no image. Googlebot does run
// JavaScript, but it queues the render, so real HTML is faster to index too.
//
// WHY THE PUBLIC ROUTES ONLY
//
// The full route tree also holds the admin panel and the login screen, which
// need the Redux store, redux-persist (localStorage) and a live API. None of
// that exists in Node, and none of it should ever be prerendered anyway. The
// public marketing pages touch neither Redux nor the DOM during render — every
// window/document call in them sits inside a useEffect, which server rendering
// never runs — so they render here cleanly with nothing stubbed.
//
// WHY react-dom/static AND NOT renderToString
//
// Pages are React.lazy(), so renderToString would capture the Suspense
// fallback — a spinner — instead of the page. React 19's prerender APIs wait
// for every Suspense boundary to settle before producing output, which is
// exactly the semantics a build-time render needs.
//
// The web-streams `prerender` is the right import rather than the Node-stream
// `prerenderToNodeStream`: this module is bundled under browser resolve
// conditions, so "react-dom/static" lands on the browser build, which only
// exports the former. Node has had a global ReadableStream for years.
//
// WHY THE HEAD IS BUILT HERE AND NOT READ OFF THE RENDER
//
// The obvious approach is to let <SEO /> render during this pass and scrape
// the tags back out of the markup. It is also fragile — it depends on where
// React chooses to emit hoisted metadata when rendering a fragment rather than
// a whole document, and on parsing HTML with a regex.
//
// So <SEO /> renders nothing on the server (it is browser-guarded), and the
// head is built here from the same getSeo() call the component uses. Same
// single source of truth, two renderers, nothing parsed.

const BASE = import.meta.env.BASE_URL || "/";

// The plugin hands back whatever URL it queued. Routes are declared without
// the deployment base, so strip it before handing the path to the router.
const toRoutePath = (url) => {
  let path = String(url || "/");
  try {
    path = new URL(path, "http://localhost").pathname;
  } catch {
    /* already a bare path */
  }
  if (BASE !== "/" && path.startsWith(BASE)) path = `/${path.slice(BASE.length)}`;
  path = path.replace(/\/{2,}/g, "/");
  // Everything but the root is stored without a trailing slash.
  return path !== "/" ? path.replace(/\/+$/, "") || "/" : "/";
};

// Read the React stream to a string. The prelude is complete only once the
// stream ends, which is the point at which all Suspense boundaries resolved.
const streamToString = async (stream) => {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value, { stream: true });
  }
  return out + decoder.decode();
};

// The exact tag set <SEO /> renders in the browser, as plain objects for the
// plugin to serialise. Kept in the same order for an easy visual diff between
// a prerendered file and a live page's inspector.
const headElements = (seo) => {
  const meta = [
    { name: "description", content: seo.description },
    seo.keywords ? { name: "keywords", content: seo.keywords } : null,
    { name: "robots", content: seo.robots },

    { property: "og:site_name", content: siteConfig.name },
    { property: "og:locale", content: siteConfig.locale },
    { property: "og:type", content: seo.type },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:url", content: seo.url },
    { property: "og:image", content: seo.image },
    { property: "og:image:alt", content: seo.title },

    { name: "twitter:card", content: siteConfig.twitterCard },
    { name: "twitter:title", content: seo.title },
    { name: "twitter:description", content: seo.description },
    { name: "twitter:image", content: seo.image },
  ].filter(Boolean);

  const elements = new Set(meta.map((props) => ({ type: "meta", props })));

  elements.add({ type: "link", props: { rel: "canonical", href: seo.canonical } });

  if (seo.jsonLd) {
    elements.add({
      type: "script",
      // data-seo matches the selector SEO.jsx upserts against, so a
      // client-side navigation replaces this block instead of adding a second.
      props: {
        type: "application/ld+json",
        "data-seo": "",
        children: JSON.stringify(seo.jsonLd),
      },
    });
  }

  return elements;
};

export async function prerender({ url }) {
  const path = toRoutePath(url);
  const seo = getSeo(path);

  const router = createMemoryRouter([publicRoutes], { initialEntries: [path] });

  const { prelude } = await reactPrerender(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );

  const html = await streamToString(prelude);

  return {
    html,
    head: { lang: "en", title: seo.title, elements: headElements(seo) },
    // Returned on every call, so the queue is seeded from seo-data.js rather
    // than from whatever happens to be linked in the rendered markup. A page
    // that nothing links to still gets a file.
    links: new Set(getPrerenderRoutes()),
  };
}
