/* =========================================================
   LA MÁXIMA — Transiciones (window.LMotion)
   Animaciones nativas que pide la app. Sin dependencias.
   ========================================================= */
(() => {
  // Se consulta en cada llamada: la preferencia puede cambiar con la página abierta
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sacudida para avisar que falta elegir algo */
  function shake(el) {
    if (reduced()) return;
    el.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], 240);
  }

  /* Galería del producto: la foto anterior queda encima, como copia, y se desvanece.
     La nueva se precarga antes, para que el fundido no parpadee. */
  const swaps = new WeakMap();   // por foto: último pedido, copia puesta encima y aparición en curso

  async function swapPhoto(img, src) {
    const state = swaps.get(img) || { turn: 0, copy: null, arrival: null };
    swaps.set(img, state);
    const turn = ++state.turn;
    // La que ya se ve: solo anula la que estuviera cargando
    if (img.getAttribute("src") === src) return;
    const next = new Image();
    next.src = src;
    const ready = !!next.decode && await next.decode().then(() => true, () => false);
    // Mientras cargaba se eligió otra miniatura: gana la última
    if (turn !== state.turn) return;
    state.copy?.remove();   // a lo sumo una copia
    state.arrival?.cancel();   // y la original vuelve a verse entera
    // Sin precarga o sin Element.animate: cambio directo
    if (!ready || !img.animate) { img.src = src; return; }
    // La copia toma el tamaño y el ajuste de la original y, por ir después, se pinta encima
    const copy = (state.copy = img.cloneNode());
    copy.className = "photo-ghost";
    copy.alt = "";
    copy.setAttribute("aria-hidden", "true");
    img.after(copy);
    img.src = src;
    const timing = { duration: reduced() ? 150 : 220, easing: "ease" };
    const fade = copy.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, fill: "forwards" });
    // En .stage las fotos pueden ser recortes transparentes: la nueva también aparece poco a poco
    // para que el cruce no sea un corte. Sin fill: al terminar o cancelarse no queda nada puesto en ella
    if (img.parentElement?.classList.contains("stage")) state.arrival = img.animate([{ opacity: 0 }, { opacity: 1 }], timing);
    await new Promise((end) => { fade.onfinish = fade.oncancel = end; });
    copy.remove();
  }

  /* Se resuelve cuando la animación termina o se cancela; el reloj cubre las que no llegan a hacerlo */
  const ended = (animation, max) => new Promise((end) => {
    animation.onfinish = animation.oncancel = end;
    setTimeout(end, max);
  });

  /* Línea que se quita del carrito: se desvanece hacia la derecha. La promesa siempre se resuelve */
  function leave(el) {
    if (!el?.animate) return Promise.resolve();
    el.style.pointerEvents = "none";   // mientras se va no recibe toques (tampoco su enlace)
    const still = reduced();
    const out = el.animate(
      still ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(24px)" }],
      // "forwards": no reaparece mientras la lista se vuelve a pintar
      { duration: still ? 150 : 220, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" },
    );
    return ended(out, 400);
  }

  /* Latido: el contador del carrito al cambiar y el corazón al marcarlo */
  function pop(el) {
    if (reduced() || !el?.animate) return;
    el.animate([{ scale: "1" }, { scale: "1.35" }, { scale: "1" }], 220);
  }

  /* Resalta una vez la línea recién agregada. Para animar solo la opacidad es una capa encima:
     se mantiene mientras llega el panel y luego se desvanece */
  function flash(el) {
    if (!el?.animate) return;
    const layer = document.createElement("span");
    layer.className = "line-flash";
    layer.setAttribute("aria-hidden", "true");
    el.append(layer);
    const [hold, fade] = reduced() ? [150, 150] : [360, 220];   // llegada del panel y fundido
    const light = layer.animate(
      [{ opacity: .35, offset: 0 }, { opacity: .35, offset: hold / (hold + fade) }, { opacity: 0, offset: 1 }],
      { duration: hold + fade },
    );
    ended(light, hold + fade + 100).then(() => layer.remove());
  }

  /* ---------- Filtros y orden de la tienda ---------- */

  /* Qué cambió entre dos dibujos de una rejilla, según el sitio de cada tarjeta (por id): cuánto
     hay que desplazar las movidas para verlas donde estaban y cuáles no estaban */
  function deltas(before, after) {
    const moved = [], entered = [];
    after.forEach((now, id) => {
      const was = before.get(id);
      if (!was) return entered.push(id);
      const dx = was.x - now.x, dy = was.y - now.y;
      if (dx || dy) moved.push({ id, dx, dy });
    });
    return { moved, entered };
  }

  const cardsIn = (nodes) => [...nodes].filter((el) => el.dataset.id);
  const measure = (cards) => new Map(cards.map((card) => [card.dataset.id, card.getBoundingClientRect()]));
  const inWindow = (r) => r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  const slides = new WeakMap();   // por tarjeta: la animación puesta aquí

  /* Vuelve a dibujar una rejilla de tarjetas (cada una con data-id). Las que continúan conservan
     su nodo y, si se veían, se deslizan a su nuevo sitio; las demás aparecen */
  function render(container, html) {
    // Primer dibujo (o navegador sin replaceChildren): solo el contenido; la aparición es del scroll
    if (!container.firstElementChild || !container.replaceChildren) { container.innerHTML = html; return; }
    const template = document.createElement("template");
    template.innerHTML = html;
    const next = [...template.content.children];
    const cards = cardsIn(next);
    if (!cards.length) { container.innerHTML = html; return; }   // el mensaje de "próximamente"

    const old = cardsIn(container.children);
    // Antes de medir, fuera lo que desplaza una tarjeta: el deslizamiento anterior y la aparición pendiente
    old.forEach((card) => {
      slides.get(card)?.cancel();
      card.removeAttribute("data-reveal");
    });
    // Como sitio anterior solo cuenta el que se veía: la que llega desde fuera de la ventana aparece
    // como nueva, porque deslizarla dejaría la rejilla vacía mientras viaja. Se decide al medir: al
    // redibujar pueden cambiar la altura de la página, el desplazamiento y la ventana
    const before = new Map([...measure(old)].filter(([, r]) => inWindow(r)));

    const kept = new Map(old.map((card) => [card.dataset.id, card]));
    const nodes = next.map((fresh) => {
      const card = kept.get(fresh.dataset.id);
      if (!card) return fresh;
      // Queda como recién dibujada: sin clases ni estilos de su aparición, y con el corazón al día
      card.className = fresh.className;
      card.removeAttribute("style");
      card.querySelector(".fav")?.classList.toggle("on", !!fresh.querySelector(".fav")?.classList.contains("on"));
      return card;
    });
    const shown = cardsIn(nodes);
    shown.forEach((card) => { card.dataset.seen = "1"; });   // motion.js no las vuelve a ocultar
    container.replaceChildren(...nodes);

    const after = measure(shown);
    const byId = new Map(shown.map((card) => [card.dataset.id, card]));
    const still = reduced();
    // Solo lo que cae en la ventana. Sin fill: al terminar o cancelarse no queda nada puesto
    const play = (id, frames, duration) => {
      const card = byId.get(id);
      if (card.animate && inWindow(after.get(id))) slides.set(card, card.animate(frames, { duration, easing: "cubic-bezier(.22, .8, .2, 1)" }));
    };
    const { moved, entered } = deltas(before, after);
    if (!still) moved.forEach(({ id, dx, dy }) => play(id, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], 360));
    entered.forEach((id) => play(id, [{ opacity: 0 }, { opacity: 1 }], still ? 150 : 220));
  }

  /* ---------- Panel de filtros ---------- */

  const folds = new WeakMap();   // por panel: la animación puesta aquí para el último pedido
  // Un panel oculto no ocupa nada
  const NOTHING = { height: "0px", marginTop: "0px", marginBottom: "0px", paddingTop: "0px", paddingBottom: "0px" };

  /* El alto y los espacios verticales del panel tal como se ve ahora, también a media animación */
  function size(el) {
    const css = getComputedStyle(el);
    if (css.display === "none") return NOTHING;
    const { marginTop, marginBottom, paddingTop, paddingBottom } = css;
    return { height: el.getBoundingClientRect().height + "px", marginTop, marginBottom, paddingTop, paddingBottom };
  }

  /* Abre o cierra un panel animando su alto. `apply(open)` hace el cambio de verdad: al abrir,
     antes de animar; al cerrar, al terminar. Manda la última llamada. Mientras dura el cambio,
     lo pedido está en data-want, porque al cerrarse el panel todavía se ve abierto; después se
     quita y vuelve a mandar el estado real, que puede cambiar sin pasar por aquí */
  async function expand(el, open, apply) {
    el.dataset.want = open ? "open" : "closed";
    const still = reduced() || !el.animate;
    const from = still ? null : size(el);   // antes de cancelar la anterior: se parte de lo que se ve
    folds.get(el)?.cancel();
    folds.delete(el);
    if (still) {
      apply(open);
      delete el.dataset.want;
      return;
    }
    if (open) apply(true);
    // El recorte va en los fotogramas: al quitar la animación no queda ningún estilo puesto
    const frames = [from, open ? size(el) : NOTHING].map((frame) => ({ ...frame, overflow: "hidden" }));
    const fold = el.animate(frames, {
      duration: 220,
      easing: open ? "cubic-bezier(.22, .8, .2, 1)" : "cubic-bezier(.4, 0, 1, 1)",
      fill: open ? "none" : "forwards",   // al cerrar no reaparece entero antes de aplicar
    });
    folds.set(el, fold);
    await ended(fold, 400);
    if (folds.get(el) !== fold) return;   // ya hubo otro pedido
    folds.delete(el);
    if (!open) apply(false);
    fold.cancel();
    delete el.dataset.want;
  }

  // iOS Safari solo aplica los estilos :active (respuesta al presionar) si hay un manejador táctil
  document.addEventListener("touchstart", () => {}, { passive: true });

  window.LMotion = Object.assign(window.LMotion || {}, { reduced, shake, swapPhoto, leave, pop, flash, deltas, render, expand });
})();
