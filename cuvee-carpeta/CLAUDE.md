# CUVÉE · Reglas del proyecto

Estas reglas son obligatorias para cualquier cambio en el proyecto.

## 1. Cada plantilla vive en la carpeta de su categoría

| Categoría | Carpeta (sitio estático) | Carpeta en Next.js (`public/webs/`) |
| --- | --- | --- |
| Italiano | `italiano/` | `public/webs/italiano/` |
| Asiático | `asiatico/` | `public/webs/asiatico/` |
| Postres | `postres/` | `public/webs/postres/` |
| Café & Brunch | `cafe/` | `public/webs/cafe-brunch/` |
| Autor & Grill | `brasas/` | `public/webs/autor-grill/` |

- Toda plantilla nueva o editada se guarda directamente dentro de la carpeta de su categoría.
- No se dejan archivos HTML sueltos en la raíz. En la raíz solo están `index.html` (catálogo principal), `categoria.html`, `cuvee-principal.html` (redirige a `index.html`) y las carpetas de imágenes compartidas (`img pizza/`, `img ingredientes/`, `videos/`).
- No se mueven ni se borran las carpetas de imágenes, como `postres/postresimg/` y `postres/postresimg-nuevos/`.
- No se revierte la organización por carpetas de categoría.
- El sitio estático se guarda en la carpeta local del usuario (`cuvee-carpeta`) y se replica en este repositorio, en `cuvee-carpeta/`.

## 2. Todo cambio se refleja de inmediato en el catálogo

Al añadir, renombrar o quitar una plantilla, en el mismo cambio hay que actualizar:

- `index.html`: el bloque `CONFIG`, en el array `pages` de su categoría.
- `categoria.html`: el objeto `CATEGORIAS`.
- `lib/catalog.ts`: el objeto `CATEGORY_PAGES` del sitio Next.js.
- `public/images/previews/<nombre>.jpg`: la captura de portada (960×600, JPEG ligero) que muestra la tarjeta de la categoría. Se regenera con `node scripts/previews.mjs`.

La vista de categoría nunca monta las plantillas en `<iframe>`: en iPhone, varias páginas vivas a la vez cierran la pestaña por falta de memoria. Cada tarjeta muestra la captura y la plantilla solo se abre al tocarla.

Los enlaces y las vistas previas usan solo rutas relativas limpias, como `./cafe/matin.html`. Un espacio en el nombre se escribe `%20`. Nunca se usan rutas absolutas ni `C:\...`, para que todo funcione igual en local (`file://`) y en GitHub Pages.

No se toca el diseño del carrusel infinito por categoría (Italiano, Asiático, Postres, Café & Brunch, Autor & Grill):

- El nombre grande va dentro de cada tarjeta, sin repetir textos ni añadir etiquetas extra.
- La tarjeta central es la más grande y lleva borde rojo.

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
