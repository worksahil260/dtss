// Injects the Google Tag Manager snippets into index.html at build time.
//
// WHY A PLUGIN RATHER THAN PASTING THE SNIPPET INTO index.html
//
// The container ID is an environment variable and is deliberately empty until
// the real one is issued. Vite's %VITE_GTM_ID% substitution would happily
// write the snippet with an empty id, which produces a request to
// googletagmanager.com/gtm.js?id= and a <noscript> iframe pointing at a 404.
// Injecting from a plugin means "no id configured" results in no markup at
// all, which is the only honest representation of "GTM is not set up yet".
//
// It also keeps index.html readable. That file is the template every one of
// the 47 prerendered pages is built from, so anything added there appears 47
// times and is worth keeping deliberate.
//
// ORDER WITH THE PRERENDERER: transformIndexHtml runs while the HTML template
// is being produced, before vite-prerender-plugin clones it per route — so
// both snippets end up in every prerendered page without extra work.

export function gtmPlugin({ containerId }) {
  const id = (containerId || "").trim();
  const enabled = /^GTM-[A-Z0-9]+$/i.test(id);

  return {
    name: "dtss:gtm",

    transformIndexHtml() {
      if (!enabled) {
        if (id) {
          // A value that is present but malformed is a typo, not a decision —
          // say so rather than silently shipping no analytics.
          this.warn?.(`[gtm] VITE_GTM_ID="${id}" is not a valid container id (expected GTM-XXXXXXX); GTM not injected`);
        }
        return [];
      }

      return [
        {
          // GTM's documented position: as high in <head> as possible, so the
          // container is loading while the rest of the page parses.
          tag: "script",
          attrs: { "data-gtm": "" },
          children: gtmHeadScript(id),
          injectTo: "head-prepend",
        },
        {
          // The noscript fallback has to be the first thing inside <body>.
          // It is not dead weight here: the site is prerendered, so a visitor
          // with JavaScript disabled still gets a readable page, and this is
          // the only way that visit is ever counted.
          tag: "noscript",
          children: `<iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          injectTo: "body-prepend",
        },
      ];
    },
  };
}

// GTM's official snippet, with the dataLayer created before the container
// loads so events pushed during startup are not lost.
const gtmHeadScript = (id) => `
window.dataLayer = window.dataLayer || [];
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`.trim();
