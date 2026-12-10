// Writes docs/SEO-CONTENT.md — the reviewable list of every page's SEO copy.
//
//   node plugins/seo-report.mjs
//
// Run it after changing seo-data.js (or any page copy it derives from) so the
// review document never drifts from what the site actually serves.
//
// It also validates, because a review document full of broken entries wastes
// the reviewer's time: duplicate titles or descriptions, lengths that will be
// truncated in a search result, missing fields, and canonical URLs that are
// not absolute.

import { createServer } from "vite";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "docs/SEO-CONTENT.md";

// Google truncates around these. They are guidance, not hard limits — a title
// a few characters over is fine, one at 95 is not.
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
  mode: "production",
});

let seo;
try {
  seo = await server.ssrLoadModule("/src/config/seo-data.js");
} finally {
  await server.close();
}

const { allPages, getSeo, getIndexableRoutes, SITE_URL } = seo;

// Group for a readable document rather than one flat list of 47 rows.
const groupOf = (path) => {
  if (path === "/") return "Homepage";
  if (path.startsWith("/services/")) return "Service pages";
  if (path.startsWith("/industries/")) return "Industry pages";
  if (path.startsWith("/ifm/")) return "IFM 2.0 pages";
  if (path.startsWith("/blogs/")) return "Blog posts";
  if (path.startsWith("/case-studies/")) return "Case studies";
  if (["/login", "/register"].includes(path)) return "Admin entry (noindex)";
  if (["/privacy-policy", "/cookie-policy"].includes(path)) return "Legal (noindex)";
  return "Main pages";
};

const ORDER = [
  "Homepage",
  "Main pages",
  "Service pages",
  "Industry pages",
  "IFM 2.0 pages",
  "Case studies",
  "Blog posts",
  "Legal (noindex)",
  "Admin entry (noindex)",
];

const rows = Object.keys(allPages)
  .sort()
  .map((path) => {
    const s = getSeo(path);
    return {
      path,
      group: groupOf(path),
      title: s.title,
      description: s.description,
      keywords: s.keywords,
      robots: s.robots,
      canonical: s.canonical,
      image: s.image,
      schema: s.jsonLd ? s.jsonLd["@graph"].map((g) => g["@type"]).join(" + ") : "—",
    };
  });

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const problems = [];
const seenTitle = new Map();
const seenDesc = new Map();

for (const r of rows) {
  if (seenTitle.has(r.title)) {
    problems.push(`DUPLICATE TITLE — ${r.path} repeats the title on ${seenTitle.get(r.title)}`);
  } else {
    seenTitle.set(r.title, r.path);
  }

  if (!r.description) {
    problems.push(`MISSING DESCRIPTION — ${r.path}`);
  } else if (seenDesc.has(r.description)) {
    problems.push(`DUPLICATE DESCRIPTION — ${r.path} repeats ${seenDesc.get(r.description)}`);
  } else {
    seenDesc.set(r.description, r.path);
  }

  // Length rules exist so a snippet is not truncated in a search result. A
  // noindex page has no snippet, so holding it to them just adds noise.
  const indexed = !r.robots.includes("noindex");

  if (indexed && r.title.length > TITLE_MAX + 15) {
    problems.push(`TITLE TOO LONG (${r.title.length}) — ${r.path}`);
  }
  if (indexed && r.description && r.description.length > DESC_MAX) {
    problems.push(`DESCRIPTION TOO LONG (${r.description.length}) — ${r.path}`);
  }
  if (indexed && r.description && r.description.length < DESC_MIN) {
    problems.push(`DESCRIPTION SHORT (${r.description.length}) — ${r.path}`);
  }
  if (!/^https?:\/\//.test(r.canonical)) {
    problems.push(`CANONICAL NOT ABSOLUTE — ${r.path} => ${r.canonical}`);
  }
  if (!r.canonical.startsWith(SITE_URL)) {
    problems.push(`CANONICAL WRONG DOMAIN — ${r.path} => ${r.canonical}`);
  }

  // og:image must be a FILE url. Checking only that it is absolute is not
  // enough — a trailing slash makes it a directory url that 404s, and the
  // only visible symptom is that shared links lose their thumbnail.
  if (!r.image) {
    problems.push(`MISSING IMAGE — ${r.path}`);
  } else if (!/^https?:\/\//.test(r.image)) {
    problems.push(`IMAGE NOT ABSOLUTE — ${r.path} => ${r.image}`);
  } else if (r.image.endsWith("/")) {
    problems.push(`IMAGE HAS TRAILING SLASH — ${r.path} => ${r.image}`);
  } else if (!/\.(jpe?g|png|webp|gif|svg)$/i.test(new URL(r.image).pathname)) {
    problems.push(`IMAGE NOT A FILE — ${r.path} => ${r.image}`);
  }
}

// ---------------------------------------------------------------------------
// Document
// ---------------------------------------------------------------------------

const esc = (v) => String(v ?? "").replace(/\|/g, "\\|");
const lines = [];

lines.push("# DTSS website — SEO content for review");
lines.push("");
lines.push("> **DRAFT — NOT APPROVED.** Every title, description and keyword list below was");
lines.push("> written from the copy already on each page. None of it has been reviewed by");
lines.push("> DTSS. Please mark anything that misstates the business and it will be changed.");
lines.push("");
lines.push(`Generated from \`src/config/seo-data.js\` — regenerate with \`node ${"plugins/seo-report.mjs"}\`.`);
lines.push("");
lines.push("| | |");
lines.push("|---|---|");
lines.push(`| Pages documented | **${rows.length}** |`);
lines.push(`| In the production sitemap | **${getIndexableRoutes().length}** |`);
lines.push(`| Excluded (noindex) | **${rows.length - getIndexableRoutes().length}** |`);
lines.push(`| Production base URL | \`${SITE_URL}\` |`);
lines.push("");
lines.push("Guidance used: titles ≤ ~60 characters, descriptions 70–160, every title and");
lines.push("description unique across the site.");
lines.push("");

lines.push("## Validation");
lines.push("");
if (!problems.length) {
  lines.push("No issues. No duplicate titles or descriptions, all lengths within range,");
  lines.push("every canonical absolute and on the production domain.");
} else {
  lines.push(`${problems.length} issue(s):`);
  lines.push("");
  problems.forEach((p) => lines.push(`- ${p}`));
}
lines.push("");

for (const group of ORDER) {
  const groupRows = rows.filter((r) => r.group === group);
  if (!groupRows.length) continue;

  lines.push(`## ${group} (${groupRows.length})`);
  lines.push("");

  for (const r of groupRows) {
    lines.push(`### \`${r.path}\``);
    lines.push("");
    lines.push("| Field | Value |");
    lines.push("|---|---|");
    lines.push(`| **Title** (${r.title.length}) | ${esc(r.title)} |`);
    lines.push(`| **Description** (${r.description.length}) | ${esc(r.description)} |`);
    lines.push(`| **Keywords** | ${esc(r.keywords) || "—"} |`);
    lines.push(`| **Robots** | \`${r.robots}\` |`);
    lines.push(`| **Canonical** | ${esc(r.canonical)} |`);
    lines.push(`| **Share image** | ${esc(r.image)} |`);
    lines.push(`| **Structured data** | ${esc(r.schema)} |`);
    lines.push("");
  }
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, lines.join("\n"));

console.log(`wrote ${OUT}`);
console.log(`  pages      : ${rows.length}`);
console.log(`  sitemap    : ${getIndexableRoutes().length}`);
console.log(`  validation : ${problems.length ? `${problems.length} issue(s)` : "clean"}`);
problems.slice(0, 20).forEach((p) => console.log(`    - ${p}`));
