// Regenera las capturas de la vista de categoría (public/images/previews/<nombre>.jpg, 960×600)
// y las portadas horizontales del carrusel principal (public/images/covers/<categoria>.jpg, 960×600).
// Con COVERS_ONLY=1 solo regenera las portadas.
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
for (const href of process.env.COVERS_ONLY ? [] : hrefs) {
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
// Portadas del carrusel: captura de escritorio (horizontal) de la web elegida para cada categoría (ver CATEGORY_COVERS en lib/catalog.ts).
const COVERS = {
  italiano: "/webs/italiano/ruota-pizzeria.html",
  asiatico: "/webs/asiatico/cuvee-omakase.html",
  postres: "/webs/postres/cuvee-postres.html",
  "cafe-brunch": "/webs/cafe-brunch/cuvee-cafe-bounce3.html",
  urbano: "/webs/autor-grill/cuvee-street.html",
};
for (const [cat, href] of Object.entries(COVERS)) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + href, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelector("#lskip")?.click());
  await page.waitForTimeout(2500);
  const png = await page.screenshot();
  await sharp(png).resize(960, 600).jpeg({ quality: 74, progressive: true }).toFile(`public/images/covers/${cat}.jpg`);
  console.log("ok cover", cat);
  await page.close();
}
await browser.close();
// Las huellas ?v= de lib/asset-versions.json se recalculan solas en `npm run build` (prebuild).
