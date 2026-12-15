# CUVÉE · Reglas del proyecto

Estas reglas son obligatorias para cualquier cambio en el proyecto.

## 1. Fuente única: `public/webs/<categoria>/`

Las plantillas solo existen en `public/webs/<categoria>/`. Es la única fuente de verdad: lo que hay ahí es exactamente lo que se ve en producción.

| Categoría | Carpeta |
| --- | --- |
| Italiano | `public/webs/italiano/` |
| Asiático | `public/webs/asiatico/` |
| Postres | `public/webs/postres/` |
| Café & Brunch | `public/webs/cafe-brunch/` |
| Urbano | `public/webs/autor-grill/` (ruta antigua `/catalogo/autor-grill` redirige a `/catalogo/urbano`) |

- Toda plantilla nueva o editada se guarda directamente en `public/webs/<categoria>/`.
- Nunca se crean ni se mantienen copias en la raíz del repositorio (`italiano/`, `asiatico/`, `postres/`, `cafe/`, `brasas/`, `cuvee-carpeta/`…), ni se sincronizan copias con la carpeta local del usuario. Si el usuario trae una plantilla desde su PC, se copia a `public/webs/<categoria>/` y desde ese momento solo se edita ahí.
- Las imágenes propias de una plantilla van dentro de su carpeta de categoría, con rutas relativas a la plantilla (por ejemplo `./img-pizza/diavola.webp`, `./postresimg/...`). Se usan formatos ligeros (WebP o JPEG), nunca PNG de varios MB.
- No se mueven ni se borran las carpetas de imágenes existentes, como `public/webs/postres/postresimg/` y `public/webs/postres/postresimg-nuevos/`.
- Los nombres de archivo no llevan espacios.

## 2. Todo cambio se refleja de inmediato en el catálogo

Al añadir, renombrar o quitar una plantilla, en el mismo cambio hay que actualizar:

- `lib/catalog.ts`: el objeto `CATEGORY_PAGES`, con `href: "/webs/<categoria>/<archivo>.html"`.
- `public/images/previews/<archivo>.jpg`: la captura de portada (960×600, JPEG ligero) que muestra la tarjeta de la categoría.
- `public/images/covers/<categoria>.jpg`: la portada horizontal (960×600) del carrusel principal, si cambia la web que la usa (ver `COVERS` en `scripts/previews.mjs` y `CATEGORY_COVERS` en `lib/catalog.ts`).
- Ambas capturas se regeneran juntas con `node scripts/previews.mjs` (con el sitio en marcha en `npx next start -p 3000`).

### Sin caché obsoleta

Las URLs de plantillas, capturas y portadas llevan `?v=<huella>` mediante `versioned()` de `lib/assets.ts`. Las huellas están en `lib/asset-versions.json`, que se regenera solo en cada `npm run build` (`prebuild` → `scripts/asset-versions.mjs`). Cualquier imagen o enlace nuevo a `public/webs` o `public/images` debe pasar por `versioned()`.

La vista de categoría nunca monta las plantillas en `<iframe>`: en iPhone, varias páginas vivas a la vez cierran la pestaña por falta de memoria. Cada tarjeta muestra la captura y la plantilla solo se abre al tocarla.

No se toca el diseño del carrusel infinito por categoría (Italiano, Asiático, Postres, Café & Brunch, Urbano):

- El nombre grande va dentro de cada tarjeta. Cada tarjeta es una ventana de navegador (3 botones, URL `cuvee.design/demo-<categoria>`, etiqueta «Plantilla web») con la barra de navegación del sitio (sin botones de acción dentro); la central añade la frase de `CATEGORY_DEMOS` y, debajo, el botón «Ver plantillas», que abre la categoría.
- La tarjeta central es la más grande y lleva borde rojo.
- Las tarjetas son horizontales (16:10) y muestran la captura de escritorio de la web.

### Flujo obligatorio de sincronización (Claude → carpeta local → CUVÉE)

Cada categoría tiene **4 plantillas activas**. Cada vez que llega o se genera un archivo nuevo, o se actualiza uno, en ese mismo paso:

1. **Repo (fuente de verdad):** se guarda en `public/webs/<categoria>/<archivo>.html`, **reemplazando** la versión anterior con el mismo nombre (nunca `-v2`, `-copia`, `-nuevo`, `index.html` ni carpetas `sync-AAAA-MM-DD`). Sus imágenes van en una subcarpeta propia de la categoría con rutas relativas (`./img-omakase/`, `./helados/`…).
2. **Catálogo:** se enlaza en `CATEGORY_PAGES` (`lib/catalog.ts`) y se regeneran sus capturas con `node scripts/previews.mjs`.
3. **Publicación:** `npm run build` (recalcula las huellas `?v=`) y commit + push directo a `main`; Vercel publica CUVÉE.
4. **Carpeta local del usuario** (`Documents\cuvee-carpeta`): si está conectada, se copia ahí el mismo archivo, con el mismo nombre y las mismas subcarpetas de imágenes, sobrescribiendo la versión vieja. Equivalencias de carpeta: `cafe-brunch/` ↔ `cafe/` y `autor-grill/` ↔ `brasas/`; el resto se llama igual.
5. **Vista previa en Claude:** se actualiza el mismo Artefacto (ver sección 6), nunca uno nuevo.

Así lo que muestra Claude, la carpeta local y lo publicado en CUVÉE son el mismo archivo. Si se trae algo de la carpeta local o de la carpeta compartida, se compara primero con `public/webs/` y solo se usa si es más nuevo y está completo; las marcas ajenas (por ejemplo nombres de chef o de local) se pasan a CUVÉE.

`entrega/cuvee-principal.html` es la página principal descargable para el cliente (no es una plantilla) y es el único HTML fuera de `public/webs/`.

## 3. Marca y limpieza

- Todo va bajo la marca **CUVÉE**: títulos, logos, textos, correos y redes. No se usan nombres antiguos o inventados (Velours, Fuego Street, Bounce…).
- No se dejan botones temporales de prueba, como "(nueva plantilla) →".

## 4. JavaScript defensivo

- Antes de usar un elemento, se comprueba que existe: `const el = document.querySelector(...); if (!el) return;`.
- Cada página lleva en `<head>` el rect vacío `window.__R0`. Las medidas se escriben `(el?.getBoundingClientRect?.() ?? __R0)`.
- No debe haber errores de consola ni 404.

## 5. Verificar y subir directo a `main`

1. Abrir cada página tocada, en escritorio y en móvil, y comprobar que no hay 404 ni errores de consola.
2. Ejecutar `npx next build`, que debe pasar.
3. Hacer commit y push directo a `main`, sin Pull Requests.

## 6. Artefactos de vista previa

- No se crea un Artefacto nuevo cada vez que se hace un cambio. Si ya existe un Artefacto para esa página en el chat, se actualiza siempre ese mismo Artefacto (mismo ID y mismo título fijo, sin renombrarlo) para que se guarden como versiones dentro de una sola miniatura.
- Cuando solo se edita directamente un archivo `.html` del repositorio, el cambio se aplica al archivo sin generar Artefactos duplicados de vista previa, a menos que el usuario lo pida expresamente.
