# Auditoría de skills para animaciones y transiciones · La Máxima

Fecha: 2 de diciembre de 2026. Complementa a [AUDITORIA-SKILLS.md](AUDITORIA-SKILLS.md).

## 1. Resumen

- De las 97 skills instaladas, **una debe mandar: `impeccable`** (comando `animate`). Las demás sirven de proceso o de consulta.
- **No hace falta ninguna librería.** El sitio ya tiene `motion.js` y CSS propio. Lo que falta se puede hacer con CSS, Web Animations API y View Transitions.
- La web ya tiene bastante movimiento al hacer scroll. Lo que falta son las **transiciones al interactuar**: abrir, cerrar, filtrar, cambiar de foto y cambiar de página.
- `motion-framer`, la única skill instalada solo de animación, está pensada para React. **No conviene aquí.**

## 2. Skills relacionadas con movimiento

| Skill | Qué aporta | Choque con este proyecto | Veredicto |
|---|---|---|---|
| `impeccable` 4.9.2 (`animate`) | Plan de movimiento, tiempos y curvas, respeta lo que ya existe, sin dependencias de más. Trae captura de cuadros y un revisor de movimiento. | Ninguno. | **Principal** |
| `impeccable` (`audit`, `optimize`, `polish`) | Rendimiento, accesibilidad y acabado después de animar. | Ninguno. | **Usar al final** |
| `superpowers:brainstorming` → `writing-plans` | Acordar qué se anima antes de escribir código. | Ninguno. | **Usar antes** |
| `superpowers:verification-before-completion` + `run` | Comprobar en el navegador. | Ninguno. | **Usar** |
| `ui-ux-pro-max` (`data/motion.csv`) | Tabla de patrones con duración, curva y qué evitar. | Los ejemplos son de GSAP. | Consulta de tiempos |
| `hallmark` (`microinteractions.md`) | Buenas recetas para botones, modal, menú, avisos y movimiento reducido. | La skill pide no usarse sobre un diseño existente si no la nombras. | Consulta |
| `taste-skill:redesign-existing-projects` | Ideas: máscaras, entradas escalonadas, rebotes. | Incluye scroll con inercia, vidrio y grano, que cambian el estilo. | Solo ideas |
| `taste-skill:design-taste-frontend` | Reglas de rendimiento y accesibilidad. | Orientada a React con Motion o GSAP. Prohíbe `addEventListener("scroll")`, que `motion.js` usa. | No como guía |
| `taste-skill:gpt-taste` y `high-end-visual-design` | Movimiento muy cargado (GSAP, pins, tarjetas apiladas). | Imponen otra estética. | No |
| `motion-framer` 1.0.0 | Animaciones con componentes. | Para React; obligaría a rehacer el sitio. | No |
| `nateherk-design:scroll-craft` | Landing narrativa con scroll. | Crea páginas nuevas; generar imágenes cuesta (`KIE_AI_API_KEY`). | Solo para la landing de un drop |
| `brag` | Video de lanzamiento. | No anima la web. | Aparte |

**Regla para no mezclar:** dar la orden como `/impeccable animate`. Pedir solo "agrega animaciones" puede disparar varias skills de diseño que se contradicen.

## 3. Qué se mueve hoy

| Ya existe | Dónde |
|---|---|
| Apariciones al hacer scroll, escalonadas | `web/js/motion.js`, en las 5 páginas |
| Hero fijo que se aleja, zoom y parallax en "Acerca" | `motion.js` (portada) |
| Footer tipo telón | `motion.js` (escritorio) |
| Pantalla de carga y entrada del menú y hero | `styles.css`, sección Movimiento |
| Carrito lateral, fondo oscuro, aviso (toast), botón de WhatsApp | `styles.css` |
| Hover en paneles, tarjetas, categorías y enlaces | `styles.css` |
| Sacudida si no eliges talla | `app.js` |

## 4. Qué falta

| Prioridad | Elemento | Hoy | Propuesta (sin librerías) |
|---|---|---|---|
| Alta | Modal del pedido, buscador, menú móvil, menús desplegables | Aparecen de golpe (duración 0 s, comprobado) | Fundido y desplazamiento corto, con salida más rápida (`@starting-style`) |
| Alta | Botones, tallas, filtros | Sin estado de presionado (no hay `:active`) | Respuesta de 100–150 ms al tocar |
| Alta | Cambio de página | Salto directo (no hay `@view-transition`) | Transición entre páginas, y que la foto de la tarjeta "viaje" a la ficha |
| Media | Galería del producto | La foto cambia en seco | Fundido cruzado, precargando la imagen |
| Media | Filtros y orden en la tienda | La cuadrícula se redibuja y repite la aparición | Reacomodo suave con `document.startViewTransition` |
| Media | Carrito: agregar, quitar, cantidad | Se redibuja todo | Salida de la línea y pulso en el contador |
| Media | Favorito (corazón) | Cambio instantáneo | Pequeño latido al marcar |
| Baja | Preguntas frecuentes y panel de filtros | Abren de golpe | Apertura animada |

## 5. Cosas que corregir en el movimiento actual

1. **Movimiento reducido a medias.** `scroll-behavior: smooth` sigue activo y la sacudida de tallas se ejecuta igual. En cambio, `* { transition: none }` quita hasta los fundidos útiles.
2. **Transiciones sin propiedad** (`.2s` o `.15s`, equivale a `all`) en `.dd__all`, enlaces del footer, `.seg span` y `.size`.
3. **`.tri__panel` anima `flex-grow`**, que recalcula el diseño. Revisar si se siente fluido en equipos modestos.
4. **Las apariciones se repiten al filtrar**, porque las tarjetas se crean de nuevo. En una tienda puede sentirse lento.

## 6. Caminos posibles

| Camino | Qué es | A favor | En contra |
|---|---|---|---|
| **A. Nativo (recomendado)** | `impeccable animate` sobre el CSS y `motion.js` actuales | Sin dependencias ni build, ligero, mantiene el estilo | Las transiciones entre páginas no se ven en todos los navegadores |
| B. Con GSAP | Agregar la librería, con los patrones de `ui-ux-pro-max` | Secuencias y efectos más elaborados | Una dependencia más que cargar y mantener |
| C. Landing cinematográfica | `scroll-craft` para una página aparte de un drop | Mucho impacto | No resuelve "toda la web"; imágenes de pago |

Sobre compatibilidad: según mi información, la transición entre páginas funciona en Chrome, Edge y Safari recientes; donde no, la página cambia como hoy. No lo verifiqué en línea hoy, y habrá que probarlo en un teléfono real y dentro de Instagram y WhatsApp.

## 7. Orden sugerido (camino A)

1. Guardar en git lo que está pendiente.
2. Acordar intensidad y momento principal (propuesta: **de la tarjeta a la ficha del producto**).
3. `impeccable document` para fijar el estilo y las reglas de movimiento.
4. Corregir la sección 5.
5. Transiciones de prioridad alta, luego media y baja.
6. Probar normal y con movimiento reducido, en escritorio y móvil; cerrar con `impeccable polish`.

## 8. Alcance

- Se leyeron: `motion.js`, las partes de movimiento de `styles.css` y `app.js`, la guía `animate` de `impeccable`, `motion.csv`, y partes de `hallmark`, `taste-skill`, `motion-framer` y `scroll-craft`. No se leyeron completas.
- En el navegador local (`tienda.html`) se comprobó: modal, buscador, menú móvil y desplegables sin transición; no hay `@view-transition`; sin errores de consola. El resto sale de leer el código.
- No se probó el rendimiento ni se ejecutó ningún comando de `impeccable`. No se modificó el sitio.
- Nota técnica: `.claude/launch.json` fija el puerto 5173 en los argumentos; si está ocupado, la vista previa abre otro puerto donde nada responde.
