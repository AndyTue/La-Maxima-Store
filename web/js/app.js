/* =========================================================
   LA MÁXIMA — App (nav, carrito, pedido por WhatsApp, páginas)
   Sin dependencias. Funciona abriendo los .html directamente.
   ========================================================= */
(() => {
  const S = window.STORE, B = window.BRANDS, C = window.CATEGORIES, P = window.PRODUCTS, M = window.MEDIA || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brand = (slug) => B.find((b) => b.slug === slug);
  const cat = (slug) => C.find((c) => c.slug === slug);
  const product = (id) => P.find((p) => p.id === id);
  // Todo texto que venga del visitante (URL, buscador) pasa por aquí antes de ir a innerHTML
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const CUR = S.currency ? " " + S.currency : "";   // moneda opcional (STORE.currency)
  const money = (n) => "$" + n.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sizeLabel = (p, s) => (p.onOrder?.includes(s) ? `${s} (bajo pedido)` : s);
  const off = (p) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0);
  const qs = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  const home = page === "home" ? "" : "index.html";

  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* ---------- Íconos ---------- */
  const I = {
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7.5-4.6-9.4-9.3A5 5 0 0 1 12 6.2a5 5 0 0 1 9.4 4.5C19.5 15.4 12 20 12 20Z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 4h2.3l2.5 11h11.3L21 7.5H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17.5" cy="19.5" r="1.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m15 5-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m9 5 7 7-7 7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    crown: '<svg class="crown" viewBox="0 0 24 16" fill="currentColor"><path d="M2 15 0 2l7 6 5-8 5 8 7-6-2 13Z"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 6h18M6 12h12M10 18h4"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>',
  };

  const brandMark = (b) => (b.logo
    ? `<img class="logo" src="${b.logo}" alt="${b.name}" loading="lazy">`
    : `<span class="bw bw--${b.cls}">${b.name}</span>`);
  const img = (src, alt, cls = "") => `<img ${cls ? `class="${cls}"` : ""} src="${src}" alt="${alt}" loading="lazy">`;
  const waLink = (t) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
  // Dirección pública del sitio, con diagonal final. Vacía si se abre como archivo y no hay siteUrl.
  const siteBase = () => {
    const base = S.siteUrl || (location.protocol.startsWith("http") ? location.origin + location.pathname.replace(/[^/]*$/, "") : "");
    return base && base.replace(/\/?$/, "/");
  };
  const productUrl = (p) => (siteBase() ? siteBase() + "producto.html?id=" + p.id : "");

  /* =========================================================
     Carrito
     ========================================================= */
  // `d`: lo que queda si no hay nada guardado que leer
  const readCart = (d) => store.get("lm_cart_v2", d).filter((l) => product(l.id));
  const readFavs = (d) => store.get("lm_favs_v2", d);
  let cart = readCart([]);
  let favs = readFavs([]);
  const saveCart = () => { store.set("lm_cart_v2", cart); renderCart(); };
  const cartCount = () => cart.reduce((a, l) => a + l.qty, 0);
  const cartTotal = () => cart.reduce((a, l) => a + product(l.id).price * l.qty, 0);
  const lineKey = (l) => l.id + "|" + l.size;

  // Líneas que están saliendo (clave → turno de su salida): siguen en el carrito hasta que termina
  const leaving = new Map();
  const dropLine = (key) => { leaving.delete(key); cart = cart.filter((l) => lineKey(l) !== key); };

  /* Quita una línea: primero sale (si hay animación) y al terminar se borra, buscándola por su clave */
  function removeLine(key, el) {
    const exit = window.LMotion?.leave?.(el);
    if (!exit) { dropLine(key); return saveCart(); }
    const turn = {};
    leaving.set(key, turn);
    exit.then(() => {
      if (leaving.get(key) !== turn) return;   // ya se aplicó, o se vació el carrito
      dropLine(key); saveCart();
    });
  }
  /* Aplica ya las salidas pendientes: ni el carrito guardado ni el pedido dependen de que la
     animación termine */
  function applyLeaving() {
    if (!leaving.size) return;
    [...leaving.keys()].forEach(dropLine);
    saveCart();
  }
  addEventListener("pagehide", applyLeaving);

  function addToCart(id, size, qty) {
    const key = lineKey({ id, size });
    // Si esa línea estaba saliendo, se quita ya: queda solo la cantidad recién agregada
    if (leaving.has(key)) dropLine(key);
    const ex = cart.find((l) => lineKey(l) === key);
    ex ? (ex.qty += qty) : cart.push({ id, size, qty });
    saveCart(); openDrawer();
    const line = $$("#drawer-items .line").find((el) => el.dataset.key === key);
    if (line) window.LMotion?.flash?.(line);
  }
  let redrawFavs;   // la pantalla de favoritos se vuelve a dibujar cuando cambia la lista
  function toggleFav(id, btn) {
    favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    store.set("lm_favs_v2", favs);
    const on = favs.includes(id);
    btn?.classList.toggle("on", on);
    if (on && btn) window.LMotion?.pop?.(btn);
    $$(".js-fav-count").forEach((e) => (e.textContent = favs.length || ""));
    toast(on ? "Agregado a favoritos" : "Quitado de favoritos");
    redrawFavs?.();
  }

  function lineHTML(l) {
    const p = product(l.id), key = lineKey(l);
    return `<div class="line${leaving.has(key) ? " is-leaving" : ""}" data-key="${esc(key)}">
      <a class="line__img" href="producto.html?id=${p.id}">${img(p.images[0], p.name)}</a>
      <div>
        <div class="line__name">${p.name}</div>
        <div class="line__size"><em>Talla:</em> <b>${sizeLabel(p, l.size)}</b></div>
        <div class="qty"><button data-q data-d="-1" aria-label="Menos">−</button><span>${l.qty}</span><button data-q data-d="1" aria-label="Más">+</button></div>
      </div>
      <div class="line__right">
        <div><div class="line__price">${money(p.price * l.qty)}</div>${p.compareAt ? `<div class="price-old">${money(p.compareAt * l.qty)}</div>` : ""}</div>
        <button class="rm" data-rm aria-label="Quitar">${I.x}</button>
      </div>
    </div>`;
  }
  const emptyHTML = `<div class="empty"><span class="it">tu carrito</span>está vacío</div>`;

  let shownCount = cartCount();   // el contador solo late cuando el número cambia, no al cargar
  function renderCart() {
    const count = cartCount();
    $$(".js-cart-count").forEach((e) => {
      e.textContent = count || "";
      if (count !== shownCount) window.LMotion?.pop?.(e);
    });
    shownCount = count;
    const html = cart.map(lineHTML).join("") || emptyHTML;
    const d = $("#drawer-items"); if (d) d.innerHTML = html;
    const cp = $("#cart-page-items");
    if (cp) { cp.innerHTML = html; $("#cart-page-count").innerHTML = `<span class="accent">${cartCount()}</span> artículos en el carrito`; }
    $$(".js-subtotal").forEach((e) => (e.textContent = money(cartTotal())));
    $$(".js-checkout").forEach((b) => (b.disabled = !cart.length));
  }
  /* Al volver con el botón atrás, la página restaurada trae el carrito y los favoritos de cuando
     se dejó: se leen de nuevo. De las rejillas, solo la de favoritos se vuelve a dibujar */
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    cart = readCart(cart);   // sin almacenamiento, queda lo que había en memoria
    favs = readFavs(favs);
    leaving.clear();   // una salida de antes ya no cambia este carrito
    shownCount = cartCount();   // refrescar no hace latir el contador
    renderCart();
    $$(".js-fav-count").forEach((el) => (el.textContent = favs.length || ""));
    $$("[data-fav]").forEach((b) => b.classList.toggle("on", favs.includes(b.dataset.fav)));
    redrawFavs?.();
  });
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q || rm) {
      const el = (q || rm).closest(".line"), key = el.dataset.key;
      const l = cart.find((x) => lineKey(x) === key);
      // La que ya está saliendo ignora más clics, aunque la lista se haya vuelto a pintar
      if (!l || leaving.has(key)) return;
      const qty = q ? l.qty + +q.dataset.d : 0;
      if (qty < 1) return removeLine(key, el);
      l.qty = qty; return saveCart();
    }
    const fv = e.target.closest("[data-fav]");
    if (fv) { e.preventDefault(); return toggleFav(fv.dataset.fav, fv); }
  });

  /* ---------- Pedido por WhatsApp ---------- */
  function buildMessage(f) {
    const items = cart.map((l, i) => {
      const p = product(l.id);
      const link = productUrl(p);
      return [
        `*${i + 1}. ${p.name}*`,
        `Marca: ${brand(p.brand).name} · Talla: ${sizeLabel(p, l.size)} · Cant: ${l.qty}`,
        `Precio: ${money(p.price * l.qty)}`,
        link ? `Ver: ${link}` : null,
      ].filter(Boolean).join("\n");
    });
    return [
      "Hola La Máxima 👋 Quiero hacer este pedido:",
      "",
      items.join("\n\n"),
      "",
      `*Total: ${money(cartTotal())}${CUR}*`,
      "",
      `Nombre: ${f.nombre}`,
      `Entrega: ${f.entrega}${f.direccion ? " — " + f.direccion : ""}`,
      `Pago: ${f.pago}`,
      f.notas ? `Notas: ${f.notas}` : null,
      "",
      "¿Me confirman disponibilidad? Gracias.",
    ].filter((x) => x !== null).join("\n");
  }
  function openCheckout() {
    applyLeaving();
    if (!cart.length) return;
    closeDrawer(false);
    $("#modal").classList.add("open"); $("#overlay").classList.add("open");
    setTimeout(() => $("#f-nombre")?.focus(), 50);
  }
  function closeModal() { $("#modal").classList.remove("open"); $("#overlay").classList.remove("open"); }

  /* =========================================================
     Layout compartido
     ========================================================= */
  function header() {
    const catLinks = C.map((c) => `<a href="tienda.html?cat=${c.slug}">${c.short || c.name}</a>`).join("");
    const brandLinks = B.map((b) => `<a href="tienda.html?marca=${b.slug}">${b.name}</a>`).join("");
    return `
    <nav class="nav" aria-label="Principal">
      <a class="nav__logo" href="index.html" aria-label="La Máxima — inicio"><img src="assets/logo/isotipo-white.png" alt="La Máxima"></a>
      <div class="nav__links">
        <div class="dd-wrap"><button class="nav__link" data-dd="dd-shop" aria-expanded="false">Tienda${I.chev}</button>
          <div class="dd" id="dd-shop"><a class="dd__all" href="tienda.html">Ver todo</a><div class="dd__grid">${catLinks}</div></div></div>
        <div class="dd-wrap"><button class="nav__link" data-dd="dd-brands" aria-expanded="false">Marcas${I.chev}</button>
          <div class="dd" id="dd-brands"><a class="dd__all" href="${home}#marcas">Todas las marcas</a><div class="dd__grid">${brandLinks}</div></div></div>
        <a class="nav__link" href="tienda.html?nuevo=1">${I.crown}Nuevo</a>
        <a class="nav__link nav__link--hot" href="envios-y-pagos.html">Envíos</a>
      </div>
      <div class="nav__icons">
        <button class="icon-btn" data-open="search" aria-label="Buscar">${I.search}</button>
        <a class="icon-btn" href="tienda.html?favs=1" aria-label="Favoritos">${I.heart}<span class="count js-fav-count">${favs.length || ""}</span></a>
        <button class="icon-btn" data-open="drawer" aria-label="Carrito">${I.cart}<span class="count js-cart-count"></span></button>
        <button class="icon-btn nav__burger" data-open="mnav" aria-label="Menú">${I.menu}</button>
      </div>
    </nav>
    <div class="mnav" id="mnav">
      <button class="icon-btn mnav__close" data-close="mnav" aria-label="Cerrar">${I.x}</button>
      <a class="big" href="tienda.html">Tienda</a>
      <a class="big" href="${home}#acerca">Acerca</a>
      <a class="big" href="${home}#marcas">Marcas</a>
      <a class="big" href="${home}#categorias">Categorías</a>
      <a class="big" href="cleaning.html">Cleaning</a>
      <a class="big" href="envios-y-pagos.html">Envíos y pagos</a>
      <a class="big" href="${home}#contacto">Contacto</a>
    </div>`;
  }

  function footer() {
    return `
    <footer class="footer">
      <div class="footer__top">
        <a class="footer__brand" href="index.html"><img src="assets/logo/wordmark-white.png" alt="La Máxima"><span class="it">calidad y nivel</span></a>
        <div class="footer__contact">
          <h2>Contacto</h2>
          <span>La Máxima<br>${S.location}</span>
          <a href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">${I.ig}@${S.instagram}</a>
          <a href="${waLink("Hola La Máxima 👋")}" target="_blank" rel="noopener">${I.wa}${S.whatsappLabel}</a>
        </div>
        <div class="footer__contact">
          <h2>Cleaning</h2>
          <span>Limpieza de tenis y gorras</span>
          <a href="https://instagram.com/${S.instagramCleaning}" target="_blank" rel="noopener">${I.ig}@${S.instagramCleaning}</a>
          <a href="cleaning.html">Ver servicios</a>
        </div>
      </div>
      <div class="footer__boxes">
        <a href="tienda.html">Todo</a><a href="${home}#marcas">Marcas</a><a href="tienda.html?nuevo=1">Nuevo</a>
        <a href="cleaning.html">Cleaning</a><a href="envios-y-pagos.html">Envíos</a><a href="${home}#acerca">Acerca</a><a href="${home}#contacto">Contacto</a>
      </div>
      <div class="footer__legal">
        <span>© 2026 La Máxima Store</span>
        <span>Diseñado por <a href="https://instagram.com/andy_tue" target="_blank" rel="noopener">Andrés Turriza</a></span>
      </div>
    </footer>
    <a class="wa-float" href="${waLink("Hola La Máxima 👋 Tengo una pregunta")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${I.wa}<span>Escríbenos</span></a>
    <button type="button" class="to-top is-hidden" aria-label="Volver arriba"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button>`;
  }

  function shells() {
    return `
    <div class="overlay" id="overlay"></div>
    <aside class="drawer" id="drawer" aria-label="Carrito">
      <div class="drawer__head"><span>Tu carrito <span class="accent js-cart-count"></span></span><button data-close="drawer" aria-label="Cerrar">${I.x}</button></div>
      <div class="drawer__items" id="drawer-items"></div>
      <div class="drawer__foot">
        <div class="subtotal"><span>Subtotal</span><span class="js-subtotal"></span></div>
        <a class="btn btn--line btn--block" href="carrito.html">Ver carrito</a>
        <button class="checkout js-checkout">${I.wa}Pedir por WhatsApp</button>
        <button class="clear-link" data-clear>Vaciar carrito</button>
      </div>
    </aside>
    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
      <form class="modal__box" id="order-form">
        <button class="modal__close" type="button" data-close="modal" aria-label="Cerrar">${I.x}</button>
        <h3 class="h" id="m-title">Tu pedido</h3>
        <span class="lead">Completa tus datos: se abre WhatsApp con tu pedido.</span>
        <div class="field"><label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" required placeholder="Tu nombre"></div>
        <div class="field"><label>Entrega</label><div class="seg">
          <label><input type="radio" name="entrega" value="Envío a domicilio" checked><span>Envío a domicilio</span></label>
          <label><input type="radio" name="entrega" value="Recoger en tienda"><span>Recoger en tienda</span></label></div></div>
        <div class="field" id="f-dir-wrap"><label for="f-dir">Ciudad / dirección</label><input id="f-dir" name="direccion" placeholder="Colonia, ciudad, CP"></div>
        <div class="field"><label>Método de pago</label><div class="seg">
          <label><input type="radio" name="pago" value="Transferencia" checked><span>Transferencia</span></label>
          <label><input type="radio" name="pago" value="Efectivo"><span>Efectivo</span></label>
          <label><input type="radio" name="pago" value="Tarjeta"><span>Tarjeta</span></label></div></div>
        <div class="field"><label for="f-notas">Notas (opcional)</label><textarea id="f-notas" name="notas" rows="2" placeholder="Algo que debamos saber"></textarea></div>
        <div class="modal__actions">
          <button class="checkout" type="submit">${I.wa}<span>Enviar pedido · <span class="js-subtotal"></span></span></button>
          <button class="btn btn--line btn--block" type="button" data-close="modal">Seguir comprando</button>
          <p class="note">No se cobra nada aquí. Confirmamos disponibilidad y pago por WhatsApp.</p>
        </div>
      </form>
    </div>
    <div class="search" id="search" role="dialog" aria-label="Buscar">
      <button class="icon-btn search__close" data-close="search" aria-label="Cerrar">${I.x}</button>
      <input id="search-input" placeholder="Buscar…" autocomplete="off">
      <div class="search__res" id="search-res"></div>
    </div>
    <div class="toast" id="toast"></div>`;
  }

  function toast(t) { const el = $("#toast"); if (!el) return; el.textContent = t; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 1800); }
  function openDrawer() { $("#drawer").classList.add("open"); $("#overlay").classList.add("open"); }
  function closeDrawer(hideOverlay = true) { $("#drawer").classList.remove("open"); if (hideOverlay) $("#overlay").classList.remove("open"); }

  /* Flecha para subir: solo se ve cuando el pie de página está en pantalla. Se mide dónde acaba
     <main> y no el pie: con el efecto telón el pie es fijo y va detrás del contenido */
  function toTop() {
    const btn = $(".to-top"), main = $("main");
    if (!btn || !main?.getBoundingClientRect) return;   // sin maquetación (pruebas) no hay qué medir
    const upd = () => btn.classList.toggle("is-hidden", main.getBoundingClientRect().bottom > innerHeight - 120);
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    if ("ResizeObserver" in window) new ResizeObserver(upd).observe(main);
    btn.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
    upd();
  }

  function mountLayout() {
    $("#site-header").innerHTML = header();
    $("#site-footer").innerHTML = footer();
    toTop();
    document.body.insertAdjacentHTML("beforeend", shells());

    $$("[data-dd]").forEach((btn) => {
      const dd = $("#" + btn.dataset.dd), wrap = btn.parentElement;
      const open = (v) => { dd.classList.toggle("open", v); btn.setAttribute("aria-expanded", v); };
      // Con ratón, el hover ya abrió el menú: el clic no debe cerrarlo. En táctil y teclado alterna.
      btn.addEventListener("click", (e) => open((e.detail > 0 && matchMedia("(hover:hover)").matches) || !dd.classList.contains("open")));
      wrap.addEventListener("mouseenter", () => matchMedia("(hover:hover)").matches && open(true));
      wrap.addEventListener("mouseleave", () => open(false));
    });
    document.addEventListener("click", (e) => {
      const o = e.target.closest("[data-open]");
      if (o) { const id = o.dataset.open; if (id === "drawer") openDrawer(); else { $("#" + id).classList.add("open"); if (id === "search") setTimeout(() => $("#search-input").focus(), 30); } }
      const c = e.target.closest("[data-close]");
      if (c) { const id = c.dataset.close; id === "drawer" ? closeDrawer() : id === "modal" ? closeModal() : $("#" + id).classList.remove("open"); }
      if (e.target.id === "overlay") { closeDrawer(); closeModal(); }
      if (e.target.closest(".js-checkout")) openCheckout();
      if (e.target.closest("[data-clear]")) { cart = []; leaving.clear(); saveCart(); }
      if (e.target.closest("#mnav a")) $("#mnav").classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeDrawer(); closeModal(); $("#search").classList.remove("open"); $("#mnav").classList.remove("open"); }
    });

    const form = $("#order-form");
    form.addEventListener("change", () => { $("#f-dir-wrap").style.display = form.entrega.value === "Recoger en tienda" ? "none" : ""; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      applyLeaving();
      if (!cart.length) return;   // sin artículos no hay pedido que mandar
      const f = Object.fromEntries(new FormData(form));
      if (f.entrega === "Recoger en tienda") f.direccion = "";
      window.open(waLink(buildMessage(f)), "_blank", "noopener");
      closeModal(); toast("Abriendo WhatsApp…");
    });

    $("#search-input").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      const res = q ? P.filter((p) => (p.name + " " + brand(p.brand).name + " " + cat(p.category).name).toLowerCase().includes(q)) : [];
      $("#search-res").innerHTML = res.map((p) => `<a href="producto.html?id=${p.id}"><span>${p.name}</span><span>${money(p.price)}</span></a>`).join("") || (q ? `<p class="muted">Sin resultados para “${esc(q)}”</p>` : "");
    });
    $("#search-input").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.value.trim()) location.href = "tienda.html?q=" + encodeURIComponent(e.target.value.trim()); });

    renderCart();
  }

  /* ---------- Tarjeta de producto ---------- */
  function cardHTML(p) {
    const o = off(p);
    return `<article class="card" data-id="${p.id}">
      <button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Favorito">${I.heart}</button>
      ${o ? `<span class="badge">${o}% OFF</span>` : ""}
      <div class="card__img ${p.light ? "light " : ""}${p.raw ? "raw" : "stage"}${p.images[1] ? " has-alt" : ""}">${img(p.images[0], p.name, "main")}${p.images[1] ? img(p.images[1], "", "alt") : ""}
        <div class="card__sizes" aria-hidden="true">${p.sizes.length < 2 ? "" : p.sizes.map((s) => `<span>${s}</span>`).join("")}</div></div>
      <div class="card__body">
        <span class="card__brand">${brand(p.brand).name}</span>
        <h3 class="card__name">${p.name}</h3>
        <div class="card__price"><span class="price">${money(p.price)}</span>${p.compareAt ? `<span class="price-old">${money(p.compareAt)}</span>` : ""}</div>
      </div>
      <a class="card__link" href="producto.html?id=${p.id}" aria-label="${p.name}"></a>
    </article>`;
  }
  const soonHTML = (t = "próximamente") => `<div class="soon"><span class="it">${t}</span>Estamos preparando esta selección. Pregúntanos por WhatsApp.</div>`;
  /* Rejilla que se vuelve a dibujar al filtrar u ordenar: con LMotion, las tarjetas se reacomodan */
  function drawGrid(el, html) {
    if (window.LMotion?.render) window.LMotion.render(el, html);
    else el.innerHTML = html;
  }

  /* =========================================================
     Carrusel de marcas del hero
     Desplazamiento nativo (dedo, trackpad) con la lista repetida 3 veces: siempre se
     descansa en la copia central, así el bucle no tiene principio ni fin.
     ========================================================= */
  function heroCarousel() {
    const tri = $("#tri"), dotBox = $("#tri-dots");
    const list = (M.heroPanels || []).filter((t) => brand(t.brand));
    const n = list.length;
    if (!n) return;
    const panel = (t, i, copy) => {
      const b = brand(t.brand);
      return `<a class="tri__panel" style="--i:${i}" href="tienda.html?marca=${b.slug}" ${copy === 1 ? `aria-label="Ver ${b.name}"` : 'aria-hidden="true" tabindex="-1"'}>
        <img src="${t.image}" alt="${copy === 1 ? t.alt || b.name : ""}" style="${t.pos ? `object-position:${t.pos};` : ""}${t.sky ? `padding-top:84px;background:${t.sky}` : ""}" ${i ? "" : 'fetchpriority="high"'} draggable="false">
        <div class="tri__foot">${brandMark(b).replace(' loading="lazy"', "")}<span class="tri__go">Ver marca</span></div>
      </a>`;
    };
    tri.innerHTML = [0, 1, 2].map((copy) => list.map((t, i) => panel(t, i, copy)).join("")).join("");
    dotBox.innerHTML = list.map(() => "<i></i>").join("");
    tri.insertAdjacentHTML("afterend", `<button class="hero__arrow hero__arrow--prev" data-go="-1" aria-label="Marca anterior">${I.prev}</button>
      <button class="hero__arrow hero__arrow--next" data-go="1" aria-label="Marca siguiente">${I.next}</button>`);

    const panels = $$(".tri__panel", tri), dots = $$("i", dotBox);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let at = n;                       // panel que está a la izquierda
    let touching = false, visible = true, settle = 0, timer = 0;

    const place = (i, behavior) => tri.scrollTo({ left: panels[i].offsetLeft, behavior });
    const mark = () => dots.forEach((d, i) => d.classList.toggle("on", i === at % n));
    const nearest = () => panels.reduce((best, p, i) => (Math.abs(p.offsetLeft - tri.scrollLeft) < Math.abs(panels[best].offsetLeft - tri.scrollLeft) ? i : best), 0);
    const recenter = () => {
      const home = n + (at % n);
      if (home !== at) { at = home; place(at, "instant"); }
    };
    const busy = () => touching || !visible || document.hidden || tri.matches(":hover") && matchMedia("(hover: hover)").matches || !!tri.querySelector(":focus-visible");
    const arm = () => {
      clearTimeout(timer);
      if (!reduce.matches) timer = setTimeout(() => { if (!busy()) go(1); arm(); }, 4000);
    };
    function go(d) {
      recenter();                     // siempre hay una copia completa a cada lado
      at += d;
      place(at, reduce.matches ? "instant" : "smooth");
      mark();
    }

    tri.addEventListener("scroll", () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (touching) return;
        at = nearest(); recenter(); mark();
      }, 140);
    }, { passive: true });
    tri.addEventListener("touchstart", () => { touching = true; }, { passive: true });
    ["touchend", "touchcancel"].forEach((ev) => tri.addEventListener(ev, () => {
      touching = false; arm();
      tri.dispatchEvent(new Event("scroll"));   // si ya no queda inercia, se acomoda igual
    }, { passive: true }));
    $$(".hero__arrow").forEach((b) => b.addEventListener("click", () => { go(+b.dataset.go); arm(); }));
    if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(tri);
    // Al girar el teléfono o cambiar el ancho, la misma marca sigue al frente
    if ("ResizeObserver" in window) new ResizeObserver(() => place(at, "instant")).observe(tri);

    place(at, "instant"); mark(); arm();
  }

  /* =========================================================
     Páginas
     ========================================================= */
  const pages = {
    home() {
      $("#about-img").src = M.about;
      heroCarousel();

      $("#brands").innerHTML = B.map((b) => {
        const n = P.filter((p) => p.brand === b.slug).length;
        return `<a class="brand-card" href="tienda.html?marca=${b.slug}">
          ${b.image ? img(b.image, "", "bg") : ""}
          <div class="brand-card__logo">${brandMark(b)}</div>
          <div class="brand-card__meta"><span>${n ? `${n} ${n === 1 ? "pieza" : "piezas"}` : "Próximamente"}</span><span>Ver</span></div>
        </a>`;
      }).join("") + `<a class="brand-card brand-card--all" href="tienda.html"><span class="h">Ver todo</span></a>`;

      // Lo nuevo con filtros tipo checkbox (como MEN / WOMEN)
      const sel = new Set();
      const chk = $("#new-filters");
      chk.innerHTML = C.map((c) => `<button class="check" data-c="${c.slug}"><i></i>${c.short || c.name}</button>`).join("");
      const renderNew = () => {
        // Una pieza por marca en cada vuelta, para que no se llene con una sola
        const porMarca = B.map((b) => P.filter((p) => p.brand === b.slug && (!sel.size || sel.has(p.category))));
        const vueltas = Math.max(0, ...porMarca.map((l) => l.length));
        const list = Array.from({ length: vueltas }, (_, i) => porMarca.map((l) => l[i]).filter(Boolean)).flat().slice(0, 8);
        drawGrid($("#new-grid"), list.map(cardHTML).join("") || soonHTML());
      };
      chk.addEventListener("click", (e) => {
        const b = e.target.closest("[data-c]"); if (!b) return;
        sel.has(b.dataset.c) ? sel.delete(b.dataset.c) : sel.add(b.dataset.c);
        b.classList.toggle("on"); renderNew();
      });
      renderNew();

      $("#cats").innerHTML = C.map((c) => `<a class="cat" href="tienda.html?cat=${c.slug}">${img(c.image, c.name).replace("<img ", `<img style="object-position:${c.pos}" `)}<div class="cat__label"><span>${c.name}</span></div></a>`).join("");

      $$(".js-hours").forEach((e) => (e.textContent = S.hours || "Escríbenos y te respondemos"));

      const wa = $(".wa-float");
      const upd = () => wa.classList.toggle("is-hidden", scrollY < innerHeight * 0.8);
      addEventListener("scroll", upd, { passive: true }); upd();
    },

    shop() {
      // Una marca o categoría que no existe (enlace viejo o mal escrito) se ignora
      const st = { marca: brand(qs.get("marca"))?.slug || "", cat: cat(qs.get("cat"))?.slug || "", q: qs.get("q") || "", nuevo: qs.has("nuevo"), favs: qs.has("favs"), talla: "", precio: "", sort: "rel" };
      const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
      const PRICES = [["", "Todos"], ["0-999", "Hasta $999"], ["1000-1499", "$1,000 a $1,499"], ["1500-99999", "$1,500 o más"]];
      const chips = (k, opts) => opts.map(([v, l, n]) => `<button class="chip ${st[k] === v ? "on" : ""}" data-k="${k}" data-v="${v}">${l}${n === undefined ? "" : ` <small>${n}</small>`}</button>`).join("");
      const inRange = (p, range) => { if (!range) return true; const [a, b] = range.split("-").map(Number); return p.price >= a && p.price <= b; };
      // Todo lo elegido menos el precio: con esto se cuentan las piezas de cada rango
      const matches = (p) => (!st.marca || p.brand === st.marca) && (!st.cat || p.category === st.cat) &&
        (!st.talla || p.sizes.includes(st.talla)) && (!st.favs || favs.includes(p.id)) &&
        (!st.q || (p.name + " " + brand(p.brand).name).toLowerCase().includes(st.q.toLowerCase()));
      function title() {
        const t = st.favs ? "Favoritos" : st.marca ? brand(st.marca).name : st.cat ? cat(st.cat).name : st.nuevo ? "Lo nuevo" : st.q ? `“${st.q}”` : "Todo";
        $("#shop-title").innerHTML = `<span class="it">tienda</span><span class="accent">${esc(t)}</span>`;
        document.title = `${t} — La Máxima`;
      }
      function ui() {
        const found = P.filter(matches);
        const prices = PRICES.map(([v, l]) => (v ? [v, l, found.filter((p) => inRange(p, v)).length] : [v, l]));
        $("#filters").innerHTML = `
          <div><h2>Categoría</h2><div class="row">${chips("cat", [["", "Todas"], ...C.map((c) => [c.slug, c.short || c.name])])}</div></div>
          <div><h2>Talla</h2><div class="row">${chips("talla", [["", "Todas"], ...SIZES.map((s) => [s, s])])}</div></div>
          <div><h2>Precio</h2><div class="row row--col">${chips("precio", prices)}</div></div>
          <div style="grid-column:1/-1"><h2>Marca</h2><div class="row">${chips("marca", [["", "Todas"], ...B.map((b) => [b.slug, b.name])])}</div></div>`;
      }
      function list() {
        let l = P.filter((p) => matches(p) && inRange(p, st.precio));
        if (st.sort === "asc") l = [...l].sort((a, b) => a.price - b.price);
        if (st.sort === "desc") l = [...l].sort((a, b) => b.price - a.price);
        $("#result-count").textContent = `${l.length} ${l.length === 1 ? "pieza" : "piezas"}`;
        drawGrid($("#shop-grid"), l.map(cardHTML).join("") || soonHTML(st.favs ? "sin favoritos" : "próximamente"));
      }
      const all = () => { title(); ui(); list(); };
      // Favoritos es su propia pantalla: solo sus productos o el aviso, sin filtros ni orden
      if (st.favs) {
        ["#sort", "#toggle-filters", "#filters", "#result-count", "#shop-ask"].forEach((s) => ($(s).hidden = true));
        title(); list();
        redrawFavs = list;
        return;
      }
      // Los filtros empiezan plegados para que se vean los productos; "Filtros" los abre
      $("#filters").hidden = true;
      $("#filters").addEventListener("click", (e) => {
        const c = e.target.closest("[data-k]"); if (c) { st[c.dataset.k] = c.dataset.v; if (c.dataset.k !== "talla" && c.dataset.k !== "precio") st.q = ""; }
        if (c) all();
      });
      $("#sort").addEventListener("change", (e) => { st.sort = e.target.value; list(); });
      $("#toggle-filters").addEventListener("click", () => {
        const f = $("#filters");
        if (!window.LMotion?.expand) { f.hidden = !f.hidden; return; }
        // Mientras se cierra todavía no está oculto: cuenta lo último pedido (data-want)
        const { want } = f.dataset;
        window.LMotion.expand(f, want ? want !== "open" : f.hidden, (open) => { f.hidden = !open; });
      });
      all();
    },

    product() {
      const p = product(qs.get("id")) || P[0];
      const b = brand(p.brand), o = off(p);
      document.title = `${p.name} — La Máxima`;
      let size = p.sizes.length < 2 ? p.sizes[0] : "", qty = 1;
      $("#pdp").innerHTML = `
        <div>
          <div class="pdp__brand"><a href="tienda.html?marca=${b.slug}">${b.name}</a><button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Favorito">${I.heart}</button></div>
          <h1 class="h pdp__title">${p.name}</h1>
          <div class="pdp__brandlogo">${brandMark(b)}</div>
        </div>
        <div class="pdp__gallery">
          <div class="pdp__main ${p.raw ? "raw" : "stage"}"><img src="${p.images[0]}" alt="${p.name}" loading="eager" fetchpriority="high"></div>
          ${p.images.length > 1 ? `<div class="pdp__thumbs">${p.images.map((s, i) => `<button class="${i ? "" : "on"}" data-i="${i}" aria-label="Foto ${i + 1}">${img(s, "")}</button>`).join("")}</div>` : ""}
        </div>
        <div class="pdp__info">
          <div class="pdp__price"><div><div class="now">${money(p.price)}${CUR}</div>${p.compareAt ? `<div class="price-old">${money(p.compareAt)}${CUR}</div>` : ""}</div>${o ? `<span class="badge" style="position:static">${o}% OFF</span>` : ""}</div>
          ${p.desc ? `<div class="pdp__desc">${p.desc.map((t) => `<p>${t}</p>`).join("")}</div>` : ""}
          <div class="sizes${p.sizes.length < 2 ? " sizes--one" : ""}" id="sizes">${p.sizes.map((s) => `<button class="size${p.sizes.length < 2 ? " on" : ""}" data-s="${s}">${s}${p.onOrder?.includes(s) ? "<small>bajo pedido</small>" : ""}</button>`).join("")}</div>
          <div class="buy">
            <div class="qty2"><button id="q-minus" aria-label="Menos">−</button><span id="q">1</span><button id="q-plus" aria-label="Más">+</button></div>
            <button class="btn" id="add">Agregar al carrito</button>
          </div>
          <div class="pdp__meta">
            <a href="${waLink(`Hola La Máxima 👋 Tengo una duda sobre la talla de: ${p.name}`)}" target="_blank" rel="noopener">¿Dudas con tu talla? Escríbenos</a>
            <a href="envios-y-pagos.html">Envíos y pagos</a>
          </div>
        </div>`;
      $(".pdp__thumbs")?.addEventListener("click", (e) => {
        const t = e.target.closest("[data-i]"); if (!t) return;
        const main = $(".pdp__main img"), src = p.images[+t.dataset.i];
        if (window.LMotion?.swapPhoto) window.LMotion.swapPhoto(main, src);
        else main.src = src;
        $$(".pdp__thumbs button").forEach((x) => x.classList.toggle("on", x === t));
      });
      $("#sizes").addEventListener("click", (e) => { const s = e.target.closest("[data-s]"); if (!s) return; size = s.dataset.s; $$(".size").forEach((x) => x.classList.toggle("on", x === s)); });
      $("#q-minus").onclick = () => { qty = Math.max(1, qty - 1); $("#q").textContent = qty; };
      $("#q-plus").onclick = () => { qty++; $("#q").textContent = qty; };
      $("#add").onclick = () => {
        if (!size) { toast("Elige una talla"); window.LMotion?.shake($("#sizes")); return; }
        addToCart(p.id, size, qty);
      };
      const rel = P.filter((x) => x.id !== p.id).slice(0, 4);
      $("#related-grid").innerHTML = rel.map(cardHTML).join("");
      if (!rel.length) $(".related").remove();
    },
  };

  mountLayout();
  (pages[page] || (() => {}))();
  $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || "Hola La Máxima 👋"); a.target = "_blank"; a.rel = "noopener"; });
})();
