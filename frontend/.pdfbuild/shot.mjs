import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(pathToFileURL(path.resolve(".pdfbuild/deck.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate(() => {
  const h = document.querySelector("h1") || document.querySelector("h2");
  return {
    fontsLoaded: document.fonts.status,
    geistAvailable: document.fonts.check('700 96px Geist'),
    computedFamily: getComputedStyle(h).fontFamily,
    actuallyUsing: getComputedStyle(h).font,
  };
});
console.log(JSON.stringify(info, null, 1));
await page.locator("section").first().screenshot({ path: ".pdfbuild/p1.png" });
await browser.close();
