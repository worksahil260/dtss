import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path";
import { vitePrerenderPlugin } from 'vite-prerender-plugin';
import { seoFilesPlugin } from './plugins/seo-files-plugin.js';
import { gtmPlugin } from './plugins/gtm-plugin.js';

// VITE_SITE_URL IS THE ONE SWITCH.
//
// It lives in .env.staging and .env.production, and a single value drives all
// four of the things that used to be edited separately:
//
//   base            — taken from the URL's path below
//   router basename — via import.meta.env.BASE_URL
//   canonical/og    — absolute URLs built from the origin (see seo-data.js)
//   sitemap + robots— generated per environment (see plugins/)
//
//   staging    https://kcom.work/dtss/demo/  ->  base "/dtss/demo/"
//   production https://dtss.in/              ->  base "/"
//
// Build with:  npm run build:staging  |  npm run build:production
//
// KEEP THE TRAILING SLASH on VITE_SITE_URL. `vite build` quietly adds one to
// `base`, but the dev server hands import.meta.env.BASE_URL over exactly as
// written — so "/dtss/demo" makes siteImage() emit "/dtss/demoimages/..." and
// every bundled image 404s locally while the deployed build still works. A
// silent, dev-only break. basePathFrom() below normalises it either way.
const basePathFrom = (siteUrl) => {
  try {
    const { pathname } = new URL(siteUrl);
    return pathname.endsWith("/") ? pathname : `${pathname}/`;
  } catch {
    return "/dtss/demo/";
  }
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // loadEnv reads .env.<mode>; the third arg "" loads every key, not just the
  // VITE_-prefixed ones, which is what we want for build-time-only settings.
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL || "https://kcom.work/dtss/demo/";
  const indexable = env.VITE_SITE_INDEXABLE === "true";

  return {
  base: basePathFrom(siteUrl),
  plugins: [
    react(),
    tailwindcss(),
    // Emits one real HTML file per route with that page's own <title> and
    // meta tags baked in. Without this, social crawlers — which never run
    // JavaScript — would see only the empty index.html shell.
    vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: path.resolve(__dirname, 'src/prerender.jsx'),
    }),
    // robots.txt + sitemap.xml, both written from seo-data.js at build time.
    seoFilesPlugin({ siteUrl, indexable }),
    // GTM head script + body noscript. Injects nothing when VITE_GTM_ID is
    // empty, which is the state until a container is issued.
    gtmPlugin({ containerId: env.VITE_GTM_ID }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: [
      "blemish-herbicide-fled.ngrok-free.dev",
      // Or use `true` during local tunnel testing if your ngrok URL changes:
      // true,
    ],
  },
  };
})
