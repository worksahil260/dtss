import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(path.resolve(".pdfbuild/deck.html")).href, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
// overflow:hidden clamps scrollHeight, so release it before measuring —
// otherwise every slide reports exactly its own height and the check is a lie
const r = await p.evaluate(() => [...document.querySelectorAll("section")].map(s => {
  const prev = s.style.overflow;
  s.style.overflow = "visible";
  s.style.height = "auto";
  const h = Math.ceil(s.getBoundingClientRect().height / 0.6666667);
  s.style.overflow = prev; s.style.height = "";
  return { id: s.id, content: h };
}));
console.log("slide".padEnd(16), "needs".padStart(7), "limit".padStart(7), "  status");
let bad = 0;
for (const x of r) {
  const over = x.content > 1080;
  if (over) bad++;
  console.log(x.id.padEnd(16), String(x.content).padStart(7), "   1080",
              over ? `  OVERFLOW by ${x.content - 1080}px` : "  fits");
}
console.log(`\n${r.length} slides, ${bad} overflowing`);
await b.close();
