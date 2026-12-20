import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(path.resolve(".pdfbuild/deck.html")).href, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
await p.locator("#sitemap").screenshot({ path: ".pdfbuild/tree.png" });
await b.close();
