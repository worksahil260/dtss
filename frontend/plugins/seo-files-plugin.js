// Writes robots.txt and sitemap.xml at build time.
//
// Both are generated rather than committed to public/ because both have to
// differ between staging and production, and a committed file cannot. Getting
// this wrong is expensive and silent: a staging robots.txt that allows
// crawling puts a byte-for-byte copy of www.dtss.in into the index, competing with
// the real site for its own keywords.
//
// The URL list comes from src/config/seo-data.js — the same module the pages
// read — so a new service page cannot appear on the site while going missing
// from the sitemap.

const SEO_MODULE = "/src/config/seo-data.js";

export function seoFilesPlugin({ siteUrl, indexable }) {
  let resolvedConfig;

  return {
    name: "dtss:seo-files",
    apply: "build",

    configResolved(config) {
      resolvedConfig = config;
    },

    // generateBundle rather than closeBundle so the files go through Rollup's
    // own output and land in dist/ alongside everything else.
    async generateBundle() {
      const base = siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`;

      // Load the SEO module through Vite so its "@/" aliases and
      // import.meta.env references resolve exactly as they do in the app. A
      // plain import() would fail on both.
      const { createServer } = await import("vite");
      const server = await createServer({
        configFile: false,
        root: resolvedConfig.root,
        mode: resolvedConfig.mode,
        resolve: resolvedConfig.resolve,
        envDir: resolvedConfig.envDir,
        server: { middlewareMode: true },
        appType: "custom",
        logLevel: "error",
      });

      let routes = [];
      try {
        const mod = await server.ssrLoadModule(SEO_MODULE);
        routes = mod.getIndexableRoutes();
      } finally {
        await server.close();
      }

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: buildRobots({ base, indexable }),
      });

      // A sitemap is a list of URLs you are asking Google to index. On staging
      // every one of those URLs is noindex, so the file would be a list of
      // pages contradicting itself. Emitting a valid-but-empty sitemap is
      // clearer than emitting none at all, because a missing file reads as a
      // deploy mistake.
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: buildSitemap({ base, routes: indexable ? routes : [] }),
      });

      const label = indexable ? "production" : "staging (noindex)";
      this.warn(
        `[seo] ${label}: robots.txt + sitemap.xml written with ${indexable ? routes.length : 0} urls`
      );
    },
  };
}

const buildRobots = ({ base, indexable }) => {
  if (!indexable) {
    return [
      "# STAGING — must never be indexed.",
      "# This site is a copy of https://www.dtss.in/ and would compete with it.",
      "User-agent: *",
      "Disallow: /",
      "",
    ].join("\n");
  }

  return [
    "User-agent: *",
    "Allow: /",
    "",
    "# The admin panel and its entry points hold nothing a searcher wants.",
    "Disallow: /admin",
    "Disallow: /login",
    "Disallow: /register",
    "",
    `Sitemap: ${base}sitemap.xml`,
    "",
  ].join("\n");
};

// Priority is a weak signal and Google largely ignores it, but it costs
// nothing and it does express the shape of the site to smaller crawlers.
const priorityFor = (route) => {
  if (route === "/") return "1.0";
  const depth = route.split("/").filter(Boolean).length;
  return depth <= 1 ? "0.8" : "0.6";
};

const changefreqFor = (route) =>
  route.startsWith("/blogs") || route.startsWith("/case-studies") ? "monthly" : "yearly";

const escapeXml = (value) =>
  value.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));

const buildSitemap = ({ base, routes }) => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const urls = routes
    .map((route) => {
      // Must match the canonical exactly — see absoluteUrl() in seo-data.js
      // for why every non-root URL carries a trailing slash.
      const path = route.replace(/^\/+/, "");
      const loc = path ? `${base}${path}/` : base;
      return [
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${changefreqFor(route)}</changefreq>`,
        `    <priority>${priorityFor(route)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ]
    .filter(Boolean)
    .join("\n");
};
