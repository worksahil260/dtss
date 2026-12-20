import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";

const html = path.resolve(".pdfbuild/deck.html");
const out  = path.resolve("docs/DTSS-Website-Structure.pdf");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(pathToFileURL(html).href, { waitUntil: "networkidle" });
// webfonts must be resolved before printing, or Chromium falls back to a
// system face and the whole deck reflows
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: out,
  width: "1280px",
  height: "720px",
  printBackground: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
  preferCSSPageSize: true,
});
await browser.close();
console.log("wrote", out);
