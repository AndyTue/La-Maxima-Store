/* =========================================================
   LA MÁXIMA — Paso entre páginas (window.LMPage)
   Va en el <head>, sin diferir: pagereveal se dispara antes
   del primer pintado. El fundido en sí está en transitions.css.
   ========================================================= */
(() => {
  /* Desde la segunda página de la sesión el menú ya estaba ahí: no repite su entrada */
  function onLoad() {
    try {
      if (sessionStorage.getItem("lm_seen")) document.documentElement.classList.add("mo-seen");
      sessionStorage.setItem("lm_seen", "1");
    } catch (e) { /* sin almacenamiento, el menú entra en cada página */ }
  }

  /* ---------- El menú y las capas abiertas ----------
     El menú viaja en su propia capa y se pintaría encima de lo que lo tapa. Con algo abierto o
     cerrándose deja de serlo: nav-flat-out en la página que se deja, nav-flat-in en la que llega. */
  const OVERLAYS = ".mnav, .overlay, .drawer, .search, .modal";

  // Los paneles se ocultan con visibility al terminar de salir; .overlay, solo con opacity
  const covered = () => [...document.querySelectorAll(OVERLAYS)].some((el) => {
    if (el.classList.contains("open")) return true;
    const style = getComputedStyle(el);
    return style.visibility !== "hidden" && Number(style.opacity) > 0;
  });

  // Aviso a la página siguiente: su menú, con capa propia, taparía lo que se está yendo
  function leaveNotice(flat) {
    try {
      if (flat) sessionStorage.setItem("lm_nav_flat", "1");
      else sessionStorage.removeItem("lm_nav_flat");
    } catch (e) { /* sin almacenamiento, solo se ajusta la página que se deja */ }
  }
  function takeNotice() {
    try {
      const told = !!sessionStorage.getItem("lm_nav_flat");
      sessionStorage.removeItem("lm_nav_flat");
      return told;
    } catch (e) { return false; }
  }

  /* ---------- La foto que viaja entre la tarjeta y la ficha ----------
     Una sola capa "product-photo" por documento: con dos, el navegador cancela todo el paso.
     Nada se nombra con movimiento reducido, con una capa abierta (se pintaría encima de ella)
     ni si el navegador no dice de dónde viene o adónde va la navegación: queda el fundido. */
  const PHOTO = "product-photo";

  // Id del producto si la dirección es la ficha (producto.html?id=…, o producto?id=… en los
  // alojamientos que quitan ".html"); si no, null
  function productId(url) {
    try {
      const u = new URL(url, typeof location === "undefined" ? undefined : location.href);
      if (!/(^|\/)producto(\.html)?$/.test(u.pathname)) return null;
      return u.searchParams.get("id") || null;
    } catch (e) { return null; }
  }

  const reduced = () => !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Adónde va la salida y de dónde viene la llegada (API de navegación; no está en todos)
  const goingTo = (event) => {
    try { return event.activation.entry.url || null; } catch (e) { return null; }
  };
  const comingFrom = () => {
    try { return window.navigation.activation.from.url || null; } catch (e) { return null; }
  };

  /* Atrás en el historial: recorrido hacia una entrada anterior. Si falta algún dato,
     se toma como hacia delante (lo de siempre) */
  const backward = (activation) => {
    try {
      const to = activation.entry.index, from = activation.from.index;
      return activation.navigationType === "traverse" && typeof to === "number" && typeof from === "number" && to < from;
    } catch (e) { return false; }
  };

  // Solo lo que se ve: una foto fuera de la ventana entraría volando desde fuera
  const inView = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  };

  // La última tarjeta tocada; cuenta aunque luego se navegue con el teclado
  let tapped = null;
  if (document.addEventListener) document.addEventListener("click", (e) => {
    const link = e.target && e.target.closest && e.target.closest(".card__link");
    if (link) tapped = link;
  }, true);

  // Foto de la tarjeta del producto: la tocada si enlaza a él, si no la primera; solo si se ve
  function cardPhoto(id) {
    const links = [...document.querySelectorAll(".card__link")].filter((a) => productId(a.href) === id);
    if (links.includes(tapped)) links.unshift(tapped);
    for (const link of links) {
      const card = link.closest(".card");
      const img = card && card.querySelector(".card__img");
      if (img && inView(img)) return img;
    }
    return null;
  }

  // Elementos con nombre puesto por este archivo y en qué lado: "salida" o "llegada"
  const named = new Map();
  function name(el, side) {
    el.style.viewTransitionName = PHOTO;
    named.set(el, side);
  }
  function unname(side) {
    for (const [el, s] of named) {
      if (side && s !== side) continue;
      el.style.viewTransitionName = "";
      named.delete(el);
    }
  }

  /* El destino se ve desde el primer pintado: sin data-reveal (motion.js no lo vuelve a ocultar
     gracias a data-seen) y sin la transición de opacidad y desplazamiento de su aparición */
  const shown = new Set();
  function show(el) {
    el.style.transition = "none";
    el.removeAttribute("data-reveal");
    el.dataset.seen = "1";
    shown.add(el);
  }
  function thaw() {
    shown.forEach((el) => { el.style.transition = ""; });
    shown.clear();
  }

  // Salida: la foto de la tarjeta tocada hacia su ficha, o la de la ficha hacia otra página
  function leave(event) {
    const to = goingTo(event);
    if (!to) return;
    const id = productId(to);
    const main = document.querySelector(".pdp__main");
    // Atrás de una ficha a otra: la foto vuelve a su tarjeta en los relacionados de la anterior
    if (id && !(main && backward(event.activation))) {
      const img = cardPhoto(id);
      if (img) name(img, "salida");
      return;
    }
    if (main && inView(main)) name(main, "salida");
  }

  // Llegada: en la ficha, su foto; en otra página, la tarjeta del producto del que se viene
  function arrive(transition) {
    const from = comingFrom();
    if (!from) return;
    const main = document.querySelector(".pdp__main");
    const id = productId(from);
    let target = null, holder = null;
    // En la ficha, su foto; salvo al volver atrás desde otra ficha: entonces la tarjeta de esa
    const toCard = !main || (!!id && backward(window.navigation.activation));
    if (!toCard) {
      if (inView(main)) { target = main; holder = main.closest(".pdp__gallery"); }
    } else {
      target = id && cardPhoto(id);
      holder = target && target.closest(".card");
    }
    if (!target) return;
    name(target, "llegada");
    if (holder) show(holder);
    const done = () => { unname("llegada"); thaw(); };
    transition.finished.then(done, done);
  }

  /* Salida de la página, antes de que se capture lo que se ve */
  function onSwap(event) {
    if (!event.viewTransition) return;
    const flat = covered();
    if (flat) document.documentElement.classList.add("nav-flat-out");
    else document.documentElement.classList.remove("nav-flat-out");
    leaveNotice(flat);
    // Fuera cualquier nombre anterior: luego, a lo sumo una foto
    unname();
    if (!flat && !reduced()) leave(event);
  }

  /* El primer pagereveal es la carga; los siguientes, regresos con el botón atrás */
  let revealed = false;

  /* Llegada a la página. La pantalla de carga de la portada no se cruza con el fundido */
  function onReveal(event) {
    const loading = !revealed;
    revealed = true;
    const told = takeNotice();
    const root = document.documentElement.classList;
    root.remove("nav-flat-out");
    // Una página restaurada trae los nombres con los que salió
    unname();
    const transition = event.viewTransition;
    if (!transition) return;
    // Al volver, <html> conserva mo-intro, pero la pantalla de carga ya pasó
    if (loading && root.contains("mo-intro")) { transition.skipTransition(); return; }
    // Una página restaurada puede traer una capa abierta
    if (told || covered()) {
      root.add("nav-flat-in");
      const done = () => root.remove("nav-flat-in");
      transition.finished.then(done, done);
      return;
    }
    if (!reduced()) arrive(transition);
  }

  /* Al volver con el botón atrás, la página restaurada trae la marca y los nombres con los que
     salió. pageshow puede llegar antes o después de pagereveal: solo se quita lo de la salida */
  function onShow(event) {
    if (!event.persisted) return;
    document.documentElement.classList.remove("nav-flat-out");
    unname("salida");
  }

  window.LMPage = Object.assign(window.LMPage || {}, { onLoad, onSwap, onReveal, onShow, productId });
  addEventListener("pageswap", onSwap);
  addEventListener("pagereveal", onReveal);
  addEventListener("pageshow", onShow);
  onLoad();
})();
