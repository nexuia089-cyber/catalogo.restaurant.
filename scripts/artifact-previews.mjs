// Regenera las capturas de las tarjetas de Artefactos & Componentes (public/images/artefactos/<archivo>.jpg, 960×600).
// Lee los bloques de lib/artifacts.ts (campo href) y fotografía cada HTML de public/artefactos/ en escritorio.
// Uso: con el sitio en marcha (npx next start -p 3000), ejecutar `node scripts/artifact-previews.mjs`.
// Necesita playwright (global o en el proyecto). CHROME_PATH permite usar un Chrome ya instalado.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const src = fs.readFileSync(new URL("../lib/artifacts.ts", import.meta.url), "utf8");
const hrefs = [...src.matchAll(/href: "(\/artefactos\/[^"]+\.html)"/g)].map((m) => m[1]);
const outDir = new URL("../public/images/artefactos/", import.meta.url);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const href of hrefs) {
  // 1440×900 CSS a escala 2/3 = imagen de 960×600 sin redimensionar después.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 / 3 });
  await page.goto(BASE + encodeURI(href), { waitUntil: "load" });
  await page.waitForTimeout(2500);
  const name = href.split("/").pop().replace(/\.html$/, "");
  await page.screenshot({ path: new URL(`${name}.jpg`, outDir).pathname, type: "jpeg", quality: 72 });
  console.log("ok", name);
  await page.close();
}
await browser.close();
