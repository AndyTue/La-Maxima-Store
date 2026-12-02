# Diseño: animaciones y transiciones nativas en La Máxima

Fecha: 2 de diciembre de 2026 · Estado: **pendiente de aprobación**

Marcas: **(tuyo)** lo pediste; **(propuesta)** lo decidí yo y puedes cambiarlo.

## 1. Intención

- Agregar animaciones y transiciones a toda la web **(tuyo)**.
- Hacerlo de forma nativa, sin React ni librerías **(tuyo)**.
- Que la tienda se sienta fluida al usarla sin hacer esperar a quien compra **(propuesta)**.

## 2. Objetivos y límites

**Objetivos:** agregar las transiciones que faltan, corregir los defectos del movimiento actual y conservar lo que ya se mueve.

**Fuera de alcance:** rediseño, textos o funciones nuevas, y los demás hallazgos de `AUDITORIA-SKILLS.md` **(propuesta)**.

**Sería un fracaso si:** se rompe el pedido por WhatsApp, la tienda se traba en el teléfono, cambia el estilo, o algo queda invisible porque una animación no corrió.

## 3. Restricciones

- HTML, CSS y JavaScript sin dependencias y sin compilar. Se puede seguir abriendo con doble clic.
- Las 9 pruebas de `tests/app.test.js` pasan hoy y deben seguir pasando.
- Hay cambios sin guardar en git. `styles.css` cambió hoy fuera de mi trabajo: se parte de su última versión.

## 4. Caminos considerados

| Camino | A favor | En contra | Resultado |
|---|---|---|---|
| **Nativo** | Ligero, sin dependencias, mantiene el estilo | Secuencias complejas cuestan más código; no todos los navegadores animan el cambio de página | **Elegido por ti** |
| Motion sin React | Secuencias y rebotes fáciles | Una librería más | Descartado |
| GSAP | Efectos elaborados | Una librería más | Descartado |
| React con Motion | Animaciones de componentes | Reescribir la tienda | Descartado por ti |

## 5. Plan de movimiento

- **Momento principal (propuesta):** al tocar un producto, su foto viaja de la tarjeta a la ficha.
- **Continuidad:** cambio de página, paneles, filtros, galería y carrito.
- **Respuesta:** botones, tallas, favoritos y contador del carrito.
- **Tiempos:** respuesta 100–150 ms, cambios 150–300 ms, paneles 300–450 ms. Las salidas, más rápidas que las entradas. Sin rebotes, salvo el que ya tiene el botón "Comprar".

| Prioridad | Elemento | Movimiento | Técnica |
|---|---|---|---|
| Principal | Tarjeta → ficha (inicio, tienda y relacionados) | La foto viaja; al volver, camino inverso si la tarjeta está a la vista | View Transitions entre páginas |
| Alta | Cambio de página | Fundido corto; el menú se queda quieto | `@view-transition` |
| Alta | Modal, buscador, menú móvil, desplegables | Fundido y desplazamiento corto, al abrir y al cerrar | Transiciones CSS con `opacity`, `transform` y `visibility` |
| Alta | Botones, tallas, filtros, iconos | Se hunden un poco al presionar | `:active` |
| Media | Galería del producto | Fundido cruzado con la foto ya cargada | Web Animations API |
| Media | Filtros y orden de la tienda | Las tarjetas se deslizan a su nuevo lugar; las nuevas aparecen | Web Animations API (medir antes y después) |
| Media | Carrito | La línea quitada sale, la agregada se resalta, el contador pulsa | Web Animations API |
| Media | Favorito | Latido al marcar | CSS |
| Baja | Preguntas frecuentes y panel de filtros | Apertura y cierre animados | Web Animations API |

## 6. Correcciones al movimiento actual

1. Con "reducir movimiento": apagar el desplazamiento suave y la sacudida de tallas.
2. Cambiar `* { transition: none }` por reglas que quiten desplazamientos y zoom pero dejen fundidos y cambios de color. Entre páginas queda un fundido corto, sin foto viajera.
3. Escribir la propiedad exacta donde hoy dice `transition: .2s` o `.15s`.
4. Que las tarjetas que ya estaban no repitan la aparición al filtrar.
5. `.tri__panel` anima `flex-grow`: se deja igual salvo que se note trabado al medirlo **(propuesta)**.

## 7. Cuidados que ya se ven en el código

| Cruce | Qué hacer |
|---|---|
| La galería del producto empieza invisible por la aparición al scroll | Si se llega con la foto viajando, no aplicar la aparición ahí |
| Al volver a la tienda las tarjetas se crean de nuevo, invisibles | La tarjeta de destino se muestra de inmediato |
| El menú repite su entrada en cada página | Entrada solo al llegar al sitio; entre páginas permanece |
| En "relacionados" ya hay una foto principal en la ficha | Solo una foto puede viajar a la vez: la tocada |
| La pantalla de carga de la portada | Se mantiene una vez por sesión y no se cruza con el fundido de página |

## 8. Compatibilidad

- Donde el navegador no anime el cambio de página, la página cambia como hoy. Todo lo demás funciona igual.
- Según la [documentación de Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document), funciona en Chrome y Edge 126 o más, y en Safari reciente. En Firefox el soporte aparece como parcial o ausente según la fuente ([caniuse](https://caniuse.com/cross-document-view-transitions)).
- El fundido entre páginas y la foto viajera requieren abrir el sitio desde un servidor o publicado; con doble clic no se debe contar con ellos.

## 9. Reglas

- Se animan `transform` y `opacity`; nada de ancho, alto o posición en las animaciones nuevas, salvo la apertura de preguntas y filtros.
- Ninguna animación bloquea un clic ni retrasa la navegación.
- El contenido es visible aunque el script falle.
- Lo cerrado no se puede enfocar con el teclado: modal, buscador, menús y carrito lateral (en el carrito esto corrige un fallo actual).

## 10. Orden de trabajo

1. Guardar en git los cambios pendientes y crear una rama.
2. Correcciones de la sección 6.
3. Prioridad alta.
4. Momento principal.
5. Prioridad media y baja.
6. Revisión final. De paso, arreglar `.claude/launch.json` para que no abra un puerto donde nada responde.

## 11. Cómo se comprueba

- `node --test` sin fallos, con pruebas nuevas donde cambie la lógica.
- En el navegador, a 1440 px y 375 px: cada fila de la tabla, con movimiento normal y reducido, sin errores en consola.
- Uso repetido: abrir y cerrar rápido, filtrar varias veces seguidas, botón atrás.
- Antes de publicar: un teléfono real y los navegadores de Instagram y WhatsApp.

## 12. Queda a criterio de quien construye

Reparto del código entre `app.js`, `motion.js` y el CSS, curvas exactas y distancias, dentro de los rangos de la sección 5.
