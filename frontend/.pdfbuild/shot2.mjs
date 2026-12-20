import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(path.resolve(".pdfbuild/deck.html")).href, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
const secs = p.locator("section");
const n = await secs.count();
// check nothing overflows its slide
const over = await p.evaluate(() => [...document.querySelectorAll("section")].map(s => ({
  id: s.id, scrollH: s.scrollHeight, clientH: s.clientHeight, overflows: s.scrollHeight > s.clientHeight + 2
})).filter(x => x.overflows));
console.log("slides:", n, "| overflowing:", JSON.stringify(over));
await secs.nth(2).screenshot({ path: ".pdfbuild/p3.png" });  // main-pages, the densest table
await b.close();
