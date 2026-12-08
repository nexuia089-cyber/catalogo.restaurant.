// Regenera las capturas de portada de la vista de categoría (public/images/previews/<nombre>.jpg).
// Uso: con el sitio en marcha (npx next start -p 3000), ejecutar `node scripts/previews.mjs`.
// Necesita playwright y sharp instalados de forma global o en el proyecto.
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const src = fs.readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const hrefs = [...src.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
const slug = (h) => h.replace(/^\/webs\/[^/]+\//, "").replace(/\.html$/, "").replace(/^\//, "");

const browser = await chromium.launch();
for (const href of hrefs) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + href, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelector("#lskip")?.click()); // salta pantallas de carga
  await page.waitForTimeout(2500);
  const png = await page.screenshot();
  await sharp(png).resize(960, 600).jpeg({ quality: 72, progressive: true }).toFile(`public/images/previews/${slug(href)}.jpg`);
  console.log("ok", slug(href));
  await page.close();
}
await browser.close();
