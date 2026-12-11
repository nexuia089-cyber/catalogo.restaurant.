// Genera lib/asset-versions.json: una huella corta (md5, 8 caracteres) de cada plantilla de public/webs
// y de cada captura de public/images (previews y covers). Se ejecuta solo antes de `next build` (prebuild),
// así cada URL lleva ?v=<huella> y el navegador nunca muestra una versión vieja tras un cambio.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const pub = path.join(root, "public");
const dirs = ["webs", "artefactos", "images/previews", "images/covers", "images/artefactos"];
const out = {};

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (dir === path.join(pub, "webs") || dir === path.join(pub, "artefactos")) walk(p); // public/webs/<categoria>/*.html y public/artefactos/<carpeta>/*.html
    } else if (/\.(html|jpe?g|webp)$/.test(e.name) && (!/^(webs|artefactos)\//.test(path.relative(pub, p).split(path.sep).join("/")) || e.name.endsWith(".html"))) {
      out["/" + path.relative(pub, p).split(path.sep).join("/")] = crypto.createHash("md5").update(fs.readFileSync(p)).digest("hex").slice(0, 8);
    }
  }
}
for (const d of dirs) if (fs.existsSync(path.join(pub, d))) walk(path.join(pub, d));

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(path.join(root, "lib/asset-versions.json"), JSON.stringify(sorted, null, 2) + "\n");
console.log(`asset-versions: ${Object.keys(sorted).length} archivos`);
