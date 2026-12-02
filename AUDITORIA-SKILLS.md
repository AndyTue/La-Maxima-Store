# Auditoría de skills · La Máxima

Fecha: 2 de diciembre de 2026

## 1. Resumen

- Hay **97 skills** disponibles en la sesión. Para este proyecto sirven de verdad unas **10**.
- El sitio es estático: HTML, CSS y JavaScript sin dependencias, sin build y **sin git**. 54 productos, pedido por WhatsApp.
- Las skills de diseño sobran y se contradicen entre sí. Conviene usar **una sola como autoridad: `impeccable`** (ya se ha usado aquí, según `web/.impeccable/hook.cache.json`).
- Lo que más puede mejorar el proyecto hoy no es rediseñar: es corregir fallos funcionales (sección 2).

## 2. Estado del proyecto (comprobado)

> **Actualización:** después de la auditoría se activó git y se corrigieron los **tres hallazgos de prioridad alta** (foto en el pedido, inyección de HTML y tienda en blanco; la categoría inexistente fallaba igual y también quedó corregida). Pruebas en `tests/app.test.js` (`node --test`). Las fotos de 47 productos solo se podrán abrir cuando el sitio esté publicado. La tabla describe el estado **anterior** a los cambios y los números de línea corresponden al primer commit.

| Prioridad | Hallazgo | Evidencia |
|---|---|---|
| Alta | **47 de 54 productos mandan el pedido de WhatsApp sin foto**, aunque el formulario promete "las fotos de cada producto". Solo 7 tienen `photo` con URL en línea; publicar el sitio y llenar `siteUrl` no lo arregla porque la ruta sigue siendo relativa. | `web/js/app.js:49` y `:117` |
| Alta | **Inyección de HTML por la URL**: `tienda.html?q=<b>…</b>` se interpreta como HTML. Un enlace malicioso podría ejecutar código en la tienda. Lo mismo pasa en el texto "Sin resultados" del buscador. | Reproducido en navegador con una etiqueta inofensiva. `web/js/app.js:383` y `:302` |
| Alta | Una marca inexistente en la URL (`?marca=noexiste`) **deja la tienda en blanco**. | Reproducido. `web/js/app.js:382` |
| Media | "También te puede gustar" muestra **siempre los primeros 4 productos** (Denim Tears), sin importar cuál se esté viendo. | Reproducido en un hoodie Alo. `web/js/app.js:460` |
| Media | Un `id` de producto inválido muestra otro producto en vez de avisar. | Reproducido. `web/js/app.js:421` |
| Media | **Essentials y Valley Dreams no tienen productos**, y Essentials es el primer panel de la portada. | `web/js/data.js` |
| Media | **Sin etiquetas Open Graph**: al compartir el enlace por WhatsApp o Instagram es probable que no salga una vista previa cuidada. Solo la portada tiene `meta description`. | Revisadas las 5 páginas |
| Media | "Aviso de privacidad" no lleva a ningún lado (`href="#"`). | `web/js/app.js:205` |
| Media | Accesibilidad: el carrito lateral no es un diálogo ni recibe el foco; al cerrarse solo se desplaza fuera de pantalla, así que sus botones siguen en el orden de tabulación. El buscador no tiene etiqueta. `carrito.html` no tiene `h1`. | Navegador y `web/css/styles.css:351` |
| Baja | El gris `#787878` sobre el fondo da 4.28:1, por debajo del 4.5:1 recomendado para texto pequeño. | Calculado |
| Baja | 11 archivos sin referencia en el sitio (626 KB): `hero.jpg`, 5 fuentes y 5 logos. | Búsqueda de referencias |

Lo que está bien: no faltan fotos de producto (154 de 154), no hubo errores de consola en la portada, no hay desbordamiento horizontal a 375 px y el movimiento respeta `prefers-reduced-motion`.

## 3. Riesgo a resolver antes de promocionar

- Los productos se llaman "Collar/Pulso **Van Cleef**" y se usa el logo oficial, pero la descripción dice "**tipo** Van Cleef". Vender o anunciar imitaciones con la marca y el logo ajenos expone a reclamos y a bloqueos en Instagram y WhatsApp Business. Recomendación: quitar nombre y logo de la marca (por ejemplo "Pulso trébol, plata .925").
- Varias fotos vienen de otras tiendas y de páginas oficiales (según los comentarios de `data.js`). Conviene reemplazarlas por fotos propias.

Esto afecta a cualquier skill de publicidad (`brag`, `banner-design`).

## 4. Inventario y veredicto

| Origen | Cant. | Veredicto para La Máxima |
|---|---|---|
| `impeccable` 4.9.2 | 1 | **Usar.** Autoridad de diseño. |
| `superpowers` 7.0.2 | 15 | **Usar una parte.** |
| Integradas de Claude Code | 16 | **Usar una parte.** |
| `anthropic-skills` | 17 | **Usar una parte** (negocio y documentos). |
| `ui-ux-pro-max` (plugin 2.13.0) | 7 | Ocasional, como consulta. |
| Copias personales en `~/.claude/skills` | 7 | **Duplicadas** del plugin anterior. |
| `taste-skill` | 13 | Casi todas sobran. |
| `hallmark` 2.0.0 | 1 | No usar sobre el diseño actual. |
| `scroll-craft` (nateherk) 0.3.1 | 1 | Más adelante, solo para una landing de campaña. |
| `brag` 0.6.0 | 2 | Más adelante, para el video de lanzamiento. |
| `motion-framer` 1.0.0 | 1 | No aplica: es para React. |
| `gtavi-claudecode` 0.1.0 | 16 | No aplica: clips de GTA 6. |

Además está el plugin **Playwright** (herramientas de navegador, sin skills). Aquí repite lo que ya hace el navegador integrado.

## 5. Qué skill usar para qué

### Usar ya

| Skill | Para qué en este proyecto |
|---|---|
| `superpowers:systematic-debugging` | Foto en WhatsApp, tienda en blanco, relacionados. |
| `security-review` / `code-review` | Revisar `app.js`, sobre todo los `innerHTML`. Requieren git para revisar cambios. |
| `superpowers:verification-before-completion` + `run` | Probar cada arreglo en el navegador antes de darlo por hecho. |
| `impeccable` (`audit`, `harden`, `adapt`, `optimize`, `polish`) | Accesibilidad, contraste, estados vacíos, móvil y rendimiento. |
| `impeccable` (`init`, `document`) | Crear `PRODUCT.md` y `DESIGN.md`. Hoy no existen y fijan el estilo (Azeret Mono, mayúsculas, navy) para que ninguna otra skill lo cambie. |
| `superpowers:brainstorming` → `writing-plans` | Funciones nuevas: stock por talla, productos relacionados, catálogo administrable. |

### Usar después

| Skill | Para qué |
|---|---|
| `anthropic-skills:xlsx` | Catálogo e inventario en una hoja, y generar `data.js` desde ella. Probablemente lo que más tiempo ahorre al dueño. |
| `anthropic-skills:docs` o `docx` | Borrador del aviso de privacidad y las políticas de cambios (revisarlo con alguien que sepa de la ley mexicana). |
| `anthropic-skills:deep-research` | Precios y competencia local. |
| `design` / `banner-design` | Historias y banners de Instagram con la identidad ya definida. Algunas funciones piden claves de IA externas. |
| `brag` (en este modelo usa `brag-slim`) | Video de lanzamiento, cuando el sitio esté publicado y resuelta la sección 3. Node y ffmpeg ya están instalados. |
| `scroll-craft` | Landing de un drop. Generar imágenes requiere `KIE_AI_API_KEY`, que es de pago. |
| `taste-skill:redesign-existing-projects` | Segunda opinión de diseño, solo como lista de revisión. |

### No usar aquí

- **`hallmark`**: sus reglas prohíben cosas que son parte de tu estilo (etiquetas en mayúsculas espaciadas, flechas pegadas a enlaces). La propia skill dice no usarla en diseños existentes salvo que la nombres.
- **Resto de `taste-skill`** (brutalist, minimalist, soft, gpt-taste, stitch, image-to-code, imagegen, v1): cada una impone otra estética.
- **`ui-styling`** (shadcn/Tailwind) y **`motion-framer`** (React): obligarían a cambiar de tecnología. `motion.js` ya cubre las animaciones.
- **`gtavi-claudecode`**, `slides`, `claude-api`, `dataviz`: sin relación con la tienda hoy.

## 6. Problemas de la instalación

1. **7 skills duplicadas** (`banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling`, `ui-ux-pro-max`): están como copias personales y dentro del plugin, **con contenido distinto**. No se sabe cuál se va a disparar. Recomendación: respaldar y quitar las personales.
2. **Demasiadas skills de diseño** compitiendo por la misma petición.
3. **Contexto desperdiciado**: las descripciones de las 97 se cargan en la sesión. Se pueden apagar plugins solo para este proyecto en `.claude/settings.json` (`gtavi-claudecode`, `motion-framer`, `hallmark`, `taste-skill`).
4. **Sin git**: `using-git-worktrees`, `finishing-a-development-branch`, `ship`, `steward` y las revisiones por diff no funcionan, y no hay forma de deshacer cambios.
5. Fuera del tema, pero visto al revisar: tu `~/.claude/settings.json` global tiene permisos aprobados que vienen de otro proyecto (descargas, `git clone *`, `gh api *`). Conviene limpiarlos.

## 7. Plan recomendado

1. `git init` y primer commit.
2. Arreglar los tres hallazgos de prioridad alta.
3. `impeccable init` y `document`; después `impeccable audit` y `harden`.
4. Open Graph, aviso de privacidad, relacionados y marcas sin producto.
5. Resolver marca y fotos (sección 3) y publicar el sitio.
6. Solo entonces: video (`brag`) y piezas para redes.

## 8. Alcance de esta auditoría

- Se revisaron las instalaciones, versiones y descripciones de las skills, y partes de los archivos de las más relevantes. No se leyeron las 97 completas ni se probó cada una.
- Los hallazgos del sitio salen de leer el código y de probarlo en el navegador local. **No** se ejecutaron los comandos de auditoría de `impeccable` ni de otras skills.
- Durante la auditoría no se modificó el sitio ni la configuración. Los cambios posteriores se indican en la sección 2.
