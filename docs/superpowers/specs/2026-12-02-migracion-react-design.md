# Diseño: migrar La Máxima a React y animar con Motion

Fecha: 2 de diciembre de 2026 · Estado: **descartado. Decidiste no usar React.**

Marcas: **(tuyo)** lo pediste; **(propuesta)** lo decidí yo y puedes cambiarlo.

## 1. Intención

- Agregar animaciones y transiciones a toda la web **(tuyo)**.
- Hacerlo migrando todo a React y usando Motion con la skill `motion-framer` **(tuyo)**.
- Que la tienda se vea y funcione como hoy, y que el movimiento sea la mejora visible **(propuesta)**.

## 2. Objetivos

1. Las 5 páginas funcionan en React con el mismo aspecto, textos y comportamiento.
2. El movimiento que ya existe se conserva.
3. Se agregan las transiciones que faltan (sección 7).
4. Los enlaces actuales siguen sirviendo y nadie pierde su carrito ni sus favoritos.

## 3. Fuera de alcance

- Rediseño, secciones o textos nuevos.
- Servidor, base de datos, pagos en línea, inventario o panel de administración.
- Los otros hallazgos de `AUDITORIA-SKILLS.md`: relacionados que no se relacionan, `id` inválido, marcas sin productos, aviso de privacidad, Open Graph, contraste, marca y fotos de terceros. Se copian como están y quedan para después **(propuesta)**.

**Sería un fracaso si:** se rompe el pedido por WhatsApp, la tienda se siente más lenta en el teléfono, cambia el estilo, o las animaciones hacen esperar para comprar.

## 4. Restricciones y estado actual

- Hoy: HTML, CSS y JavaScript sin dependencias. `app.js` (477 líneas), `motion.js` (97), `data.js` (333), `styles.css`.
- 9 pruebas en `tests/app.test.js`, todas pasan.
- Hay cambios sin guardar en git (`app.js`, `styles.css`, la auditoría) y archivos nuevos. **Se guardan antes de empezar.** `styles.css` cambió hoy durante la sesión: se parte de su última versión.
- Node 24.11 y npm 11.6 instalados.
- El sitio sigue siendo estático: se puede subir a cualquier hospedaje de archivos.
- **Cambio de uso:** hoy se puede abrir un `.html` con doble clic. Con React ya no: para verlo en tu computadora habrá que ejecutar `npm run dev`, y publicado funciona normal.

## 5. Caminos considerados

| Camino | A favor | En contra | Resultado |
|---|---|---|---|
| Nativo (CSS y View Transitions) | Sin dependencias | No usa React ni Motion | Descartado por ti |
| Con GSAP | Secuencias elaboradas | Otra librería, sin React | Descartado por ti |
| React solo en partes | Menos reescritura | Dos sistemas con el mismo carrito | Descartado |
| Motion sin React | Sin reescribir | La skill y las animaciones de componentes casi no aplican | Descartado |
| **Migrar todo a React** | Salidas animadas, reacomodo de cuadrículas, foto que viaja | Reescritura y paso de compilación | **Elegido por ti** |

Dentro del camino elegido **(propuesta)**: **Vite + React en JavaScript, como una sola aplicación con React Router.** Next.js o Astro agregan más piezas de las que una tienda estática de 5 páginas necesita. Varias páginas separadas con React evitarían el enrutador, pero impedirían que la foto viaje de una página a otra.

## 6. Cómo queda construido

### Herramientas
React 19, Vite 8, React Router 8, Motion (`import { motion } from "motion/react"`), Vitest. Versiones vigentes en npm hoy; se fijan en `package-lock.json`. La skill usa el nombre antiguo `framer-motion`: se siguen sus patrones con el paquete nuevo.

### Carpetas

```
web/
  index.html  package.json  vite.config.js
  public/assets/     imágenes, fuentes y logos (mismas rutas)
  src/
    data/            catálogo (el contenido de data.js, sin cambios)
    lib/             dinero, filtros, mensaje de WhatsApp, almacenamiento
    state/           carrito y favoritos
    components/      menú, pie, tarjeta, carrito lateral, modal, buscador, aviso
    pages/           Inicio, Tienda, Producto, Carrito, Envíos
    motion/          tiempos, curvas y piezas reutilizables
    styles.css       el actual, con las mismas clases
tests/
```

El código viejo se elimina al terminar; queda disponible en el historial de git. Todo se trabaja en una rama aparte.

### Lo que no puede cambiar

| Qué | Detalle |
|---|---|
| Direcciones | `index.html`, `tienda.html` (`marca`, `cat`, `q`, `nuevo`, `favs`), `producto.html?id=`, `carrito.html`, `envios-y-pagos.html` y sus `#secciones` |
| Hospedaje | Funciona en la raíz o en subcarpeta sin reglas del servidor: la compilación deja un archivo por cada página, con su título |
| Datos guardados | Mismas claves `lm_cart_v2` y `lm_favs_v2` |
| Pedido | Mismo texto de WhatsApp, incluidas fotos y enlaces |
| Catálogo | Se sigue editando un archivo con el mismo formato (después hay que compilar y subir) |

### Lo que el navegador hacía solo y ahora hay que cuidar
Subir al inicio al cambiar de página, recuperar la posición al volver, saltar a `#secciones` desde otra página, título de cada página, cerrar menús y paneles al navegar, y cerrar con Escape. Al volver de un producto, la tienda conserva filtros, orden y posición **(propuesta)**.

## 7. Movimiento

Motion es el único motor. Un solo archivo define tiempos y curvas **(propuesta)**: respuesta 100–150 ms, cambios 150–300 ms, paneles 300–450 ms; las salidas más rápidas que las entradas.

**Se conserva:** pantalla de carga (portada, una vez por sesión), entrada del menú y hero, apariciones al hacer scroll, hero fijo que se aleja, zoom y parallax de "Acerca", footer tipo telón, hovers y sacudida de tallas.

**Se agrega:**

| Etapa | Elemento | Movimiento |
|---|---|---|
| Momento principal **(propuesta)** | Tarjeta → ficha, desde inicio, tienda y relacionados | La foto viaja a su lugar en la ficha; al volver hace el camino inverso si la tarjeta está a la vista |
| Alta | Cambio de página | Fundido corto |
| Alta | Modal, buscador, menú móvil, desplegables | Entrada y salida |
| Alta | Botones, tallas, filtros | Respuesta al presionar |
| Media | Galería del producto | Fundido cruzado con la imagen ya cargada |
| Media | Filtros y orden | Las tarjetas se reacomodan; las que ya estaban no repiten la aparición |
| Media | Carrito | Líneas que entran y salen; pulso en el contador |
| Media | Favorito | Latido al marcar |
| Baja | Preguntas frecuentes y panel de filtros | Apertura animada |

**Reglas:**
- Con "reducir movimiento" activado: sin desplazamientos, zoom, parallax ni foto viajera; quedan fundidos cortos. Incluye el desplazamiento suave y la sacudida, que hoy no se apagan.
- Ninguna animación bloquea un clic ni retrasa la navegación.
- El contenido nunca depende de una animación para verse.

**Riesgo:** la foto que viaja entre páginas es lo más delicado (posición de scroll, recortes distintos, botón atrás). Se prueba primero en pequeño; si no queda fluida, se cambia por un fundido y te aviso.

## 8. Orden de trabajo

1. Guardar lo pendiente en git y crear la rama.
2. **Etapa 1, copia fiel:** todo en React con el movimiento actual. Se revisa contigo antes de seguir.
3. **Etapa 2, movimiento nuevo:** momento principal, luego alta, media y baja.
4. Cierre: pruebas, revisión en escritorio y móvil, y actualizar `.claude/launch.json`.

## 9. Cómo se comprueba

- Las 9 pruebas actuales se trasladan a Vitest, más pruebas del carrito, favoritos y direcciones. La lógica se escribe prueba primero.
- Comparación con capturas del sitio actual, en 1440 px, 768 px y 375 px.
- Recorrido completo: filtrar, abrir producto, elegir talla, agregar, pedir por WhatsApp (sin enviar), volver atrás, recargar.
- Con movimiento normal y reducido; sin errores en consola.
- Peso de JavaScript de la primera carga: meta menor a 150 KB comprimido **(propuesta)**.
- Antes de publicar: prueba en un teléfono real y dentro de Instagram y WhatsApp.

## 10. Queda a criterio de quien construye

Nombres de componentes, cómo repartir el estado, detalles de configuración de Vite y valores finos de cada animación dentro de los rangos de la sección 7.
