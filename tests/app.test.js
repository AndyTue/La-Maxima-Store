/* Pruebas de web/js/app.js. Sin dependencias: se ejecutan con `node --test`.
   Cargan data.js y app.js reales sobre un DOM mínimo simulado. */
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = (f) => fs.readFileSync(path.join(__dirname, "..", "web", "js", f), "utf8");

function element() {
  const handlers = {};
  return {
    innerHTML: "", textContent: "", value: "", hidden: false, disabled: false,
    dataset: {}, style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener(type, fn) { (handlers[type] ||= []).push(fn); },
    fire(type, event) { (handlers[type] || []).forEach((fn) => fn(event)); },
    insertAdjacentHTML() {}, focus() {}, setAttribute() {}, remove() {},
  };
}

function load({ url, page, cart = [], favs, siteUrl, motion, all = {} }) {
  const loc = new URL(url);
  const els = new Map();
  const $ = (sel) => { if (!els.has(sel)) els.set(sel, element()); return els.get(sel); };
  const body = element();
  body.dataset.page = page;
  const opened = [];
  const storage = { lm_cart_v2: JSON.stringify(cart) };
  if (favs) storage.lm_favs_v2 = JSON.stringify(favs);
  const onDocument = {}, onWindow = {};
  const listen = (to) => (type, fn) => { (to[type] ||= []).push(fn); };
  const emit = (to, type, event) => (to[type] || []).forEach((fn) => fn(event));
  const ctx = {
    document: { body, title: "", querySelector: $, querySelectorAll: (sel) => all[sel] || [], addEventListener: listen(onDocument) },
    location: { href: loc.href, protocol: loc.protocol, origin: loc.origin, pathname: loc.pathname, search: loc.search },
    localStorage: { getItem: (k) => storage[k] ?? null, setItem: (k, v) => { storage[k] = v; } },
    matchMedia: () => ({ matches: false }),
    addEventListener: listen(onWindow), setTimeout: () => 0, clearTimeout() {},
    open: (u) => opened.push(u),
    scrollY: 0, innerHeight: 800,
    FormData: class { constructor(form) { return Object.entries(form.fields); } },
    URL, URLSearchParams,
  };
  ctx.window = ctx;
  ctx.LMotion = motion;
  vm.createContext(ctx);
  vm.runInContext(read("data.js"), ctx);
  if (siteUrl !== undefined) ctx.STORE.siteUrl = siteUrl;
  vm.runInContext(read("app.js"), ctx);
  return {
    ctx, $, opened,
    click: (target) => emit(onDocument, "click", { target, preventDefault() {} }),
    fire: (type, event = {}) => emit(onWindow, type, event),
    saved: () => JSON.parse(storage.lm_cart_v2),
    /* Lo que otra página deja guardado mientras esta sigue en memoria */
    keep: (key, value) => { storage[key] = JSON.stringify(value); },
  };
}

/* Envía el formulario de pedido y devuelve el texto que se manda a WhatsApp */
function order(opts) {
  const app = load({ page: "cart", ...opts });
  const form = app.$("#order-form");
  form.fields = { nombre: "Prueba", entrega: "Recoger en tienda", pago: "Efectivo", notas: "" };
  form.fire("submit", { preventDefault() {} });
  return new URL(app.opened[0]).searchParams.get("text");
}

const photoLine = (msg) => msg.split("\n").find((l) => l.startsWith("Foto: "));
const LOCAL_ONLY = [{ id: "vc-collar-azul", size: "Única", qty: 1 }];

test("pedido: un producto con fotos locales lleva el enlace completo a su foto", () => {
  const msg = order({ url: "https://tienda.example/carrito.html", cart: LOCAL_ONLY });
  assert.strictEqual(photoLine(msg), "Foto: https://tienda.example/assets/products/vc-collar-azul-1.webp");
});

test("pedido: siteUrl sin diagonal final y en subcarpeta arma bien la foto", () => {
  const msg = order({ url: "file:///C:/tienda/carrito.html", cart: LOCAL_ONLY, siteUrl: "https://lamaxima.example/web" });
  assert.strictEqual(photoLine(msg), "Foto: https://lamaxima.example/web/assets/products/vc-collar-azul-1.webp");
});

test("pedido: un producto con foto original en línea la conserva a 800 px", () => {
  const msg = order({ url: "https://tienda.example/carrito.html", cart: [{ id: "allsaints-playera", size: "M", qty: 1 }] });
  assert.match(photoLine(msg), /^Foto: https:\/\/www\.novaclubmx\.com\/.*width=800$/);
});

test("pedido: abierto como archivo y sin siteUrl no manda rutas locales", () => {
  const msg = order({ url: "file:///C:/tienda/carrito.html", cart: LOCAL_ONLY });
  assert.strictEqual(photoLine(msg), undefined);
});

test("tienda: el texto de ?q= se muestra como texto, no como HTML", () => {
  const app = load({ page: "shop", url: "https://tienda.example/tienda.html?q=" + encodeURIComponent('<img src=x onerror="a&b">') });
  const html = app.$("#shop-title").innerHTML;
  assert.ok(!html.includes("<img"), html);
  assert.ok(html.includes("&lt;img src=x onerror=&quot;a&amp;b&quot;&gt;"), html);
});

test("buscador: lo escrito sin resultados se muestra como texto, no como HTML", () => {
  const app = load({ page: "cart", url: "https://tienda.example/carrito.html" });
  app.$("#search-input").fire("input", { target: { value: "<img src=x>" } });
  const html = app.$("#search-res").innerHTML;
  assert.ok(!html.includes("<img"), html);
  assert.ok(html.includes("&lt;img src=x&gt;"), html);
});

for (const param of ["marca", "cat"]) {
  test(`tienda: un valor desconocido en ?${param}= muestra todo el catálogo`, () => {
    const app = load({ page: "shop", url: `https://tienda.example/tienda.html?${param}=noexiste` });
    assert.strictEqual(app.$("#result-count").textContent, `${app.ctx.PRODUCTS.length} piezas`);
    assert.match(app.$("#shop-title").innerHTML, />Todo</);
  });
}

test("tienda: una marca válida sigue filtrando", () => {
  const app = load({ page: "shop", url: "https://tienda.example/tienda.html?marca=alo" });
  const alo = app.ctx.PRODUCTS.filter((p) => p.brand === "alo");
  assert.strictEqual(app.$("#result-count").textContent, `${alo.length} piezas`);
  assert.match(app.$("#shop-title").innerHTML, />Alo</);
});

/* ---------- Rejillas: tienda y "Lo nuevo" ---------- */
const SHOP = { page: "shop", url: "https://tienda.example/tienda.html" };
const HOME = { page: "home", url: "https://tienda.example/index.html" };
/* Los ids de las tarjetas de una rejilla, en orden */
const cardIds = (html) => [...html.matchAll(/<article class="card" data-id="([^"]*)"/g)].map((m) => m[1]);
/* LMotion que solo apunta lo que se le pide dibujar */
function recorder() {
  const calls = [];
  return { calls, motion: { render: (el, html) => calls.push({ el, html }) } };
}
/* Toca un filtro de "Lo nuevo" */
function pickCategory(app, slug) {
  const check = element();
  check.dataset.c = slug;
  app.$("#new-filters").fire("click", { target: { closest: () => check } });
}

test("tienda: cada tarjeta lleva el id de su producto", () => {
  const app = load(SHOP);
  assert.deepStrictEqual(cardIds(app.$("#shop-grid").innerHTML), [...app.ctx.PRODUCTS.map((p) => p.id)]);
});

test("tienda: el corazón de la tarjeta sale marcado solo en los favoritos", () => {
  const app = load(SHOP);
  const hearts = () => [...app.$("#shop-grid").innerHTML.matchAll(/<button class="([^"]*)" data-fav="([^"]*)"/g)]
    .filter((m) => m[2] === "vc-collar-azul" || m[2] === "allsaints-playera")
    .map((m) => `${m[2]}: ${m[1].trim()}`).sort();
  app.click(heart().btn);   // marca vc-collar-azul
  app.$("#sort").fire("change", { target: { value: "asc" } });
  assert.deepStrictEqual(hearts(), ["allsaints-playera: fav", "vc-collar-azul: fav on"]);
});

test("tienda: la rejilla se dibuja con LMotion.render, también al ordenar", () => {
  const g = recorder();
  const app = load({ ...SHOP, motion: g.motion });
  app.$("#sort").fire("change", { target: { value: "asc" } });
  assert.deepStrictEqual(g.calls.map((c) => c.el), [app.$("#shop-grid"), app.$("#shop-grid")]);
  assert.strictEqual(app.$("#shop-grid").innerHTML, "");   // escribirla es cosa de render
  const byPrice = [...app.ctx.PRODUCTS].sort((a, b) => a.price - b.price).map((p) => p.id);
  assert.deepStrictEqual(cardIds(g.calls[1].html), byPrice);
});

test("inicio: \"Lo nuevo\" se dibuja con LMotion.render, también al filtrar", () => {
  const g = recorder();
  const app = load({ ...HOME, motion: g.motion });
  const { category } = app.ctx.PRODUCTS.at(-1);
  pickCategory(app, category);
  assert.deepStrictEqual(g.calls.map((c) => c.el), [app.$("#new-grid"), app.$("#new-grid")]);
  assert.deepStrictEqual(cardIds(g.calls[1].html), [...app.ctx.PRODUCTS.filter((p) => p.category === category).slice(0, 8).map((p) => p.id)]);
});

for (const [name, motion] of [["sin LMotion", undefined], ["sin render", {}]]) {
  test(`rejillas: ${name} se escriben directamente`, () => {
    const shopApp = load({ ...SHOP, motion });
    shopApp.$("#sort").fire("change", { target: { value: "desc" } });
    const byPrice = [...shopApp.ctx.PRODUCTS].sort((a, b) => b.price - a.price).map((p) => p.id);
    assert.deepStrictEqual(cardIds(shopApp.$("#shop-grid").innerHTML), byPrice);
    assert.strictEqual(cardIds(load({ ...HOME, motion }).$("#new-grid").innerHTML).length, 8);
  });
}

/* ---------- Panel de filtros ---------- */
const toggleFilters = (app) => app.$("#toggle-filters").fire("click", {});

for (const [name, motion] of [["sin LMotion", undefined], ["sin expand", {}]]) {
  test(`tienda: ${name}, el botón de filtros los muestra y oculta al momento`, () => {
    const app = load({ ...SHOP, motion });
    toggleFilters(app);
    assert.strictEqual(app.$("#filters").hidden, false);
    toggleFilters(app);
    assert.strictEqual(app.$("#filters").hidden, true);
  });
}

/* LMotion que solo apunta lo que se le pide abrir o cerrar */
function folder() {
  const calls = [];
  return { calls, motion: { expand: (el, open, apply) => calls.push({ el, open, apply }) } };
}

test("tienda: el botón de filtros pide a LMotion.expand el cambio y apply pone o quita hidden", () => {
  const g = folder();
  const app = load({ ...SHOP, motion: g.motion });
  const filters = app.$("#filters");
  toggleFilters(app);
  assert.deepStrictEqual(g.calls.map((c) => [c.el, c.open]), [[filters, true]]);
  assert.strictEqual(filters.hidden, true);   // cambiarlo es cosa de expand
  g.calls[0].apply(true);
  assert.strictEqual(filters.hidden, false);
  toggleFilters(app);
  assert.strictEqual(g.calls[1].open, false);
  g.calls[1].apply(false);
  assert.strictEqual(filters.hidden, true);
});

for (const [name, want, hidden, next] of [
  ["otro toque mientras se cierra lo vuelve a abrir", "closed", false, true],
  ["otro toque mientras se abre lo vuelve a cerrar", "open", false, false],
]) {
  test(`tienda: filtros, ${name}`, () => {
    const g = folder();
    const app = load({ ...SHOP, motion: g.motion });
    Object.assign(app.$("#filters"), { hidden, dataset: { want } });
    toggleFilters(app);
    assert.strictEqual(g.calls[0].open, next);
  });
}

for (const query of ["", "?cat=playeras", "?marca=alo"]) {
  test(`tienda: al entrar (${query || "sin parámetros"}) los filtros están plegados`, () => {
    const app = load({ ...SHOP, url: SHOP.url + query });
    assert.strictEqual(app.$("#filters").hidden, true);
    assert.strictEqual(app.$("#toggle-filters").hidden, false);
  });
}

test("tienda: los filtros no llevan las casillas de Lo nuevo ni Favoritos", () => {
  const html = load(SHOP).$("#filters").innerHTML;
  assert.doesNotMatch(html, /data-t=|class="check/);
});

/* Los botones de precio: [valor, texto, piezas] */
const priceChips = (app) => [...app.$("#filters").innerHTML.matchAll(/data-k="precio" data-v="([^"]*)">([^<]*)(?:<small>(\d+)<\/small>)?/g)]
  .map((m) => [m[1], m[2].trim(), m[3] === undefined ? null : Number(m[3])]);
const pickPrice = (app, v) => app.$("#filters").fire("click", { target: button("[data-k]", { k: "precio", v }) });

test("tienda: el precio va en rangos con palabras y cuántas piezas hay en cada uno", () => {
  const app = load(SHOP);
  const count = (min, max) => app.ctx.PRODUCTS.filter((p) => p.price >= min && p.price <= max).length;
  assert.deepStrictEqual(priceChips(app), [
    ["", "Todos", null],
    ["0-999", "Hasta $999", count(0, 999)],
    ["1000-1499", "$1,000 a $1,499", count(1000, 1499)],
    ["1500-99999", "$1,500 o más", count(1500, 99999)],
  ]);
});

test("tienda: las piezas por precio cuentan lo ya filtrado, sin el propio precio", () => {
  const app = load({ ...SHOP, url: SHOP.url + "?cat=joyeria" });
  const total = app.ctx.PRODUCTS.filter((p) => p.category === "joyeria").length;
  pickPrice(app, "1500-99999");
  assert.deepStrictEqual(priceChips(app).map((c) => c[2]), [null, total, 0, 0]);
});

test("tienda: elegir un rango de precio deja solo sus productos", () => {
  const app = load(SHOP);
  pickPrice(app, "1000-1499");
  const ids = [...app.ctx.PRODUCTS.filter((p) => p.price >= 1000 && p.price <= 1499).map((p) => p.id)];
  assert.deepStrictEqual(cardIds(app.$("#shop-grid").innerHTML), ids);
});

/* ---------- Pantalla de favoritos ---------- */
const FAVS = { page: "shop", url: "https://tienda.example/tienda.html?favs=1" };
const CONTROLS = ["#sort", "#toggle-filters", "#filters", "#result-count"];

test("favoritos: la pantalla no muestra filtros, orden ni conteo, solo sus productos", () => {
  const app = load({ ...FAVS, favs: ["vc-collar-azul"] });
  assert.deepStrictEqual(CONTROLS.map((s) => app.$(s).hidden), [true, true, true, true]);
  assert.deepStrictEqual(cardIds(app.$("#shop-grid").innerHTML), ["vc-collar-azul"]);
});

test("favoritos: sin ninguno muestra el aviso de sin favoritos", () => {
  const app = load(FAVS);
  assert.match(app.$("#shop-grid").innerHTML, /sin favoritos/);
});

test("favoritos: la tienda normal sigue mostrando orden, conteo y botón de filtros", () => {
  const app = load(SHOP);
  assert.deepStrictEqual(CONTROLS.map((s) => app.$(s).hidden), [false, false, true, false]);
});

test("favoritos: al quitar el corazón, el producto sale de la pantalla", () => {
  const app = load({ ...FAVS, favs: ["vc-collar-azul"] });
  app.click(heart().btn);
  assert.match(app.$("#shop-grid").innerHTML, /sin favoritos/);
});

test("favoritos: al volver con atrás se dibujan los favoritos de ahora", () => {
  const app = load({ ...FAVS, favs: ["vc-collar-azul"] });
  app.keep("lm_favs_v2", ["allsaints-playera"]);
  app.fire("pageshow", { persisted: true });
  assert.deepStrictEqual(cardIds(app.$("#shop-grid").innerHTML), ["allsaints-playera"]);
});

test("favoritos: el atributo hidden gana al display del botón de filtros", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "web", "css", "styles.css"), "utf8");
  assert.match(css, /\.filters-toggle\[hidden\]\s*\{\s*display:\s*none/);
});

const SIN_TALLA = { page: "product",url: "https://tienda.example/producto.html?id=allsaints-playera" };

test("producto: agregar sin talla pide la sacudida a LMotion", () => {
  const calls = [];
  const app = load({ ...SIN_TALLA, motion: { shake: (el) => calls.push(el) } });
  app.$("#add").onclick();
  assert.deepStrictEqual(calls, [app.$("#sizes")]);
});

test("producto: sin LMotion, agregar sin talla solo avisa", () => {
  const app = load(SIN_TALLA);
  app.$("#add").onclick();
  assert.strictEqual(app.$("#toast").textContent, "Elige una talla");
  assert.strictEqual(app.ctx.localStorage.getItem("lm_cart_v2"), "[]");
});

/* Toca la segunda miniatura de la ficha; devuelve la app, las miniaturas y cuál quedó marcada */
function pickSecondPhoto(opts) {
  const marked = [];
  const thumbs = [0, 1].map((i) => {
    const t = element();
    t.dataset.i = String(i);
    t.classList = { toggle: (name, on) => { marked[i] = on; } };
    return t;
  });
  const app = load({ ...SIN_TALLA, all: { ".pdp__thumbs button": thumbs }, ...opts });
  app.$(".pdp__thumbs").fire("click", { target: { closest: () => thumbs[1] } });
  const second = app.ctx.PRODUCTS.find((p) => p.id === "allsaints-playera").images[1];
  return { app, marked, second, main: app.$(".pdp__main img") };
}

test("producto: la miniatura pide el fundido a LMotion y se marca al instante", () => {
  const calls = [];
  // La promesa nunca se resuelve: la marca no la espera
  const g = pickSecondPhoto({ motion: { swapPhoto: (img, src) => { calls.push([img, src]); return new Promise(() => {}); } } });
  assert.deepStrictEqual(calls, [[g.main, g.second]]);
  assert.strictEqual(g.main.src, undefined);
  assert.deepStrictEqual(g.marked, [false, true]);
});

for (const [name, motion] of [["sin LMotion", undefined], ["sin swapPhoto", {}]]) {
  test(`producto: ${name}, la miniatura cambia la foto directamente`, () => {
    const g = pickSecondPhoto({ motion });
    assert.strictEqual(g.main.src, g.second);
    assert.deepStrictEqual(g.marked, [false, true]);
  });
}

/* ---------- Carrito: salida de líneas, resaltado, contador y favoritos ---------- */
const COLLAR = { id: "vc-collar-azul", size: "Única", qty: 1 };
const PLAYERA = { id: "allsaints-playera", size: "M", qty: 2 };
const PULSO = { id: "vc-pulso-plata", size: "Única", qty: 1 };
const TRES = [COLLAR, PLAYERA, PULSO];
const keyOf = (l) => l.id + "|" + l.size;
const [K1, K2, K3] = TRES.map(keyOf);

/* Las claves de las líneas pintadas en el carrito lateral */
const painted = (app) => [...app.$("#drawer-items").innerHTML.matchAll(/class="line[^"]*" data-key="([^"]*)"/g)].map((m) => m[1]);
const savedKeys = (app) => app.saved().map(keyOf);

/* Un botón tal como lo ve el manejador de clics: responde a su atributo y, si es de una línea, a .line */
function button(attr, dataset, key) {
  const line = { dataset: { key } };
  const btn = { dataset, line, closest: (sel) => (sel === attr ? btn : sel === ".line" && key ? line : null) };
  return btn;
}
const remove = (key) => button("[data-rm]", { rm: "" }, key);
const less = (key) => button("[data-q]", { q: "", d: "-1" }, key);
const more = (key) => button("[data-q]", { q: "", d: "1" }, key);
const clear = () => button("[data-clear]", { clear: "" });

/* LMotion cuya salida queda pendiente hasta resolverla a mano */
function slowMotion() {
  const exits = [];
  return { exits, motion: { leave: (el) => new Promise((done) => exits.push({ el, done })) } };
}
const tick = () => new Promise((resolve) => setImmediate(resolve));
const finish = async (...exits) => { exits.forEach((x) => x.done()); await tick(); };

const cartPage = (opts) => load({ page: "cart", url: "https://tienda.example/carrito.html", cart: TRES, ...opts });
/* Ficha de un producto de talla única: agregar no pide elegir nada */
const collarPage = (opts) => load({ page: "product", url: "https://tienda.example/producto.html?id=vc-collar-azul", ...opts });

test("carrito: cada línea lleva su clave id|talla en las dos listas", () => {
  const app = cartPage();
  assert.deepStrictEqual(painted(app), [K1, K2, K3]);
  assert.strictEqual(app.$("#cart-page-items").innerHTML, app.$("#drawer-items").innerHTML);
});

test("carrito: una talla con comillas no rompe el atributo data-key", () => {
  const app = cartPage({ cart: [{ id: "allsaints-playera", size: 'M"<', qty: 1 }] });
  assert.deepStrictEqual(painted(app), ["allsaints-playera|M&quot;&lt;"]);
});

test("carrito: quitar dos veces la misma línea quita solo esa", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  const btn = remove(K1);
  app.click(btn);
  app.click(btn);
  assert.deepStrictEqual(slow.exits.map((x) => x.el), [btn.line]);
  assert.deepStrictEqual(savedKeys(app), [K1, K2, K3]);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K2, K3]);
  assert.deepStrictEqual(painted(app), [K2, K3]);
});

test("carrito: quitar dos líneas seguidas quita esas dos", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  app.click(remove(K1));
  app.click(remove(K2));
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K3]);
  assert.deepStrictEqual(painted(app), [K3]);
});

for (const [name, motion] of [["sin LMotion", undefined], ["sin leave", {}]]) {
  test(`carrito: ${name} quita al instante`, () => {
    const app = cartPage({ motion });
    app.click(remove(K2));
    assert.deepStrictEqual(savedKeys(app), [K1, K3]);
    assert.deepStrictEqual(painted(app), [K1, K3]);
  });
}

test("carrito: \"−\" en cantidad 2 resta sin animar salida", () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  app.click(less(K2));
  assert.strictEqual(slow.exits.length, 0);
  assert.strictEqual(app.saved()[1].qty, 1);
});

test("carrito: \"+\" suma a la línea de su clave", () => {
  const app = cartPage();
  app.click(more(K3));
  assert.deepStrictEqual(app.saved().map((l) => l.qty), [1, 2, 2]);
});

test("carrito: \"−\" en cantidad 1 anima la salida y al terminar quita la línea", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  const btn = less(K1);
  app.click(btn);
  assert.deepStrictEqual(slow.exits.map((x) => x.el), [btn.line]);
  assert.strictEqual(app.saved()[0].qty, 1);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K2, K3]);
});

test("carrito: la línea que sale ignora clics aunque la lista se vuelva a pintar", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  app.click(remove(K1));
  app.click(more(K2));   // repinta las dos listas: la línea que sale tiene un elemento nuevo
  app.click(more(K1));
  app.click(less(K1));
  app.click(remove(K1));
  assert.strictEqual(slow.exits.length, 1);
  assert.deepStrictEqual(app.saved().map((l) => l.qty), [1, 3, 1]);
  // Al repintar no vuelve a verse
  assert.match(app.$("#drawer-items").innerHTML, /class="line is-leaving" data-key="vc-collar-azul\|/);
  assert.strictEqual(app.$("#drawer-items").innerHTML.match(/is-leaving/g).length, 1);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K2, K3]);
});

test("carrito: al salir de la página las salidas pendientes se aplican al instante", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  app.click(remove(K1));
  app.click(remove(K3));
  app.fire("pagehide");
  assert.deepStrictEqual(savedKeys(app), [K2]);
  assert.deepStrictEqual(painted(app), [K2]);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K2]);
});

test("carrito: agregar la línea que está saliendo deja la cantidad recién agregada", async () => {
  const slow = slowMotion();
  const app = collarPage({ cart: [{ ...COLLAR, qty: 3 }], motion: slow.motion });
  app.click(remove(K1));
  app.$("#add").onclick();
  assert.deepStrictEqual(app.saved(), [COLLAR]);
  assert.doesNotMatch(app.$("#drawer-items").innerHTML, /is-leaving/);
  await finish(...slow.exits);
  assert.deepStrictEqual(app.saved(), [COLLAR]);
});

test("carrito: una salida vieja no adelanta la nueva de la misma línea", async () => {
  const slow = slowMotion();
  const app = collarPage({ cart: [COLLAR], motion: slow.motion });
  app.click(remove(K1));
  app.$("#add").onclick();
  app.click(remove(K1));
  await finish(slow.exits[0]);
  assert.deepStrictEqual(app.saved(), [COLLAR]);
  await finish(slow.exits[1]);
  assert.deepStrictEqual(app.saved(), []);
});

test("carrito: \"Vaciar carrito\" es inmediato y la salida pendiente ya no hace nada", async () => {
  const slow = slowMotion();
  const app = collarPage({ cart: TRES, motion: slow.motion });
  app.click(remove(K1));
  app.click(clear());
  assert.deepStrictEqual(app.saved(), []);
  app.$("#add").onclick();
  await finish(...slow.exits);
  assert.deepStrictEqual(app.saved(), [COLLAR]);
});

test("carrito: tras vaciar, una salida pendiente ni siquiera repinta", async () => {
  const slow = slowMotion();
  const app = cartPage({ motion: slow.motion });
  app.click(remove(K1));
  app.click(clear());
  app.$("#drawer-items").innerHTML = "sin repintar";
  await finish(...slow.exits);
  app.fire("pagehide");
  assert.strictEqual(app.$("#drawer-items").innerHTML, "sin repintar");
});

test("carrito: tras agregar se resalta esa línea en el carrito lateral", () => {
  const lines = [K2, K1].map((key) => ({ dataset: { key } }));
  const lit = [];
  const app = collarPage({ cart: [PLAYERA], all: { "#drawer-items .line": lines }, motion: { flash: (el) => lit.push(el) } });
  assert.strictEqual(lit.length, 0);
  app.$("#add").onclick();
  assert.deepStrictEqual(lit, [lines[1]]);
});

for (const [name, motion] of [["sin LMotion", undefined], ["sin flash ni pop", {}]]) {
  test(`carrito: ${name}, agregar funciona igual`, () => {
    const app = collarPage({ all: { "#drawer-items .line": [{ dataset: { key: K1 } }], ".js-cart-count": [element()] }, motion });
    app.$("#add").onclick();
    assert.deepStrictEqual(app.saved(), [COLLAR]);
  });
}

test("carrito: el contador late solo cuando el número cambia, no al cargar", async () => {
  const count = element(), popped = [];
  const slow = slowMotion();
  const app = cartPage({ all: { ".js-cart-count": [count] }, motion: { ...slow.motion, pop: (el) => popped.push(el.textContent) } });
  assert.deepStrictEqual(popped, []);
  app.click(more(K1));
  assert.deepStrictEqual(popped, [5]);
  app.click(remove(K3));
  assert.deepStrictEqual(popped, [5]);   // todavía no cambia
  await finish(...slow.exits);
  assert.deepStrictEqual(popped, [5, 4]);
  app.click(clear());
  app.click(clear());   // vaciar un carrito vacío repinta sin cambiar el número
  assert.deepStrictEqual(popped, [5, 4, ""]);
});

/* El corazón de una tarjeta; `marks` guarda cómo queda marcado tras cada toque */
function heart() {
  const btn = button("[data-fav]", { fav: "vc-collar-azul" });
  const marks = [];
  btn.classList = { toggle: (name, on) => marks.push(on) };
  return { btn, marks };
}

test("favoritos: el corazón late al marcar, no al quitar", () => {
  const popped = [];
  const app = cartPage({ motion: { pop: (el) => popped.push(el) } });
  const h = heart();
  app.click(h.btn);
  assert.deepStrictEqual(popped, [h.btn]);
  app.click(h.btn);
  assert.deepStrictEqual(popped, [h.btn]);
  assert.deepStrictEqual(h.marks, [true, false]);
});

test("favoritos: sin LMotion se marca igual", () => {
  const app = cartPage();
  const h = heart();
  app.click(h.btn);
  assert.deepStrictEqual(h.marks, [true]);
  assert.strictEqual(app.ctx.localStorage.getItem("lm_favs_v2"), '["vc-collar-azul"]');
});

/* ---------- Pedido con una línea todavía saliendo ---------- */
const checkout = () => button(".js-checkout", {});

/* La página del carrito con salidas lentas; `modal.open` dice si el pedido está abierto */
function ordering(cart) {
  const slow = slowMotion();
  const app = cartPage({ cart, motion: slow.motion });
  const modal = { open: false };
  app.$("#modal").classList = {
    add: (name) => { if (name === "open") modal.open = true; },
    remove: (name) => { if (name === "open") modal.open = false; },
  };
  return { app, slow, modal };
}
const FIELDS = { nombre: "Prueba", entrega: "Recoger en tienda", pago: "Efectivo", notas: "" };
function send(app) {
  const form = app.$("#order-form");
  form.fields = { ...FIELDS };
  form.fire("submit", { preventDefault() {} });
}
const sent = (app) => app.opened.map((u) => new URL(u).searchParams.get("text"));
/* El mensaje de un carrito que nunca tuvo otra cosa */
const orderOf = (cart) => order({ url: "https://tienda.example/carrito.html", cart });

test("pedido: con la única línea saliendo, \"Pedir por WhatsApp\" no abre el pedido", async () => {
  const { app, slow, modal } = ordering([COLLAR]);
  app.click(remove(K1));
  app.click(checkout());
  assert.strictEqual(modal.open, false);
  assert.deepStrictEqual(app.saved(), []);
  await finish(...slow.exits);
  assert.deepStrictEqual(app.saved(), []);
});

test("pedido: al abrirlo, la línea que estaba saliendo ya no está", async () => {
  const { app, slow, modal } = ordering([COLLAR, PLAYERA]);
  app.click(remove(K1));
  app.click(checkout());
  assert.strictEqual(modal.open, true);
  assert.deepStrictEqual(savedKeys(app), [K2]);
  assert.deepStrictEqual(painted(app), [K2]);
  send(app);
  assert.deepStrictEqual(sent(app), [orderOf([PLAYERA])]);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K2]);
});

test("pedido: una línea que empieza a salir con el pedido abierto no va en el mensaje", () => {
  const { app } = ordering([COLLAR, PLAYERA]);
  app.click(checkout());
  app.click(remove(K1));
  send(app);
  assert.deepStrictEqual(sent(app), [orderOf([PLAYERA])]);
  assert.deepStrictEqual(savedKeys(app), [K2]);
});

test("pedido: si al enviarlo el carrito queda vacío, no se abre WhatsApp", () => {
  const { app } = ordering([COLLAR]);
  app.click(checkout());
  app.click(remove(K1));
  send(app);
  assert.deepStrictEqual(app.opened, []);
  assert.deepStrictEqual(app.saved(), []);
});

/* ---------- Página restaurada con el botón atrás ---------- */
const restore = (app) => app.fire("pageshow", { persisted: true });
/* Un elemento de los que se repintan, uno por selector */
const badges = () => ({ ".js-cart-count": [element()], ".js-subtotal": [element()], ".js-checkout": [element()], ".js-fav-count": [element()] });

test("atrás: la página restaurada repinta el carrito guardado, sus contadores, el subtotal y los botones", () => {
  const all = badges();
  const app = cartPage({ cart: [], all });
  assert.strictEqual(all[".js-checkout"][0].disabled, true);
  app.keep("lm_cart_v2", [COLLAR, PLAYERA]);
  restore(app);
  const fresh = badges();
  const loaded = cartPage({ cart: [COLLAR, PLAYERA], all: fresh });
  for (const sel of ["#drawer-items", "#cart-page-items", "#cart-page-count"])
    assert.strictEqual(app.$(sel).innerHTML, loaded.$(sel).innerHTML, sel);
  assert.strictEqual(all[".js-cart-count"][0].textContent, 3);
  assert.strictEqual(all[".js-subtotal"][0].textContent, fresh[".js-subtotal"][0].textContent);
  assert.strictEqual(all[".js-checkout"][0].disabled, false);
});

test("atrás: lo agregado en otra página va en el pedido y no se pierde al cambiar cantidades", () => {
  const app = cartPage({ cart: [COLLAR] });
  app.keep("lm_cart_v2", [COLLAR, PLAYERA]);
  restore(app);
  send(app);
  assert.deepStrictEqual(sent(app), [orderOf([COLLAR, PLAYERA])]);
  app.click(more(K1));
  assert.deepStrictEqual(app.saved(), [{ ...COLLAR, qty: 2 }, PLAYERA]);
});

test("atrás: el carrito restaurado descarta productos que ya no existen, como al cargar", () => {
  const app = cartPage({ cart: [] });
  app.keep("lm_cart_v2", [{ id: "ya-no-existe", size: "M", qty: 1 }, COLLAR]);
  restore(app);
  assert.deepStrictEqual(painted(app), [K1]);
});

test("atrás: una salida que estaba pendiente ya no cambia el carrito releído", async () => {
  const slow = slowMotion();
  const app = cartPage({ cart: [COLLAR], motion: slow.motion });
  app.click(remove(K1));
  app.keep("lm_cart_v2", [COLLAR, PLAYERA]);
  restore(app);
  assert.doesNotMatch(app.$("#drawer-items").innerHTML, /is-leaving/);
  await finish(...slow.exits);
  assert.deepStrictEqual(savedKeys(app), [K1, K2]);
  assert.deepStrictEqual(painted(app), [K1, K2]);
  app.click(remove(K1));   // ya no cuenta como saliendo: se puede quitar
  assert.strictEqual(slow.exits.length, 2);
});

test("atrás: refrescar el carrito no hace latir el contador", () => {
  const count = element(), popped = [];
  const app = cartPage({ cart: [COLLAR], all: { ".js-cart-count": [count] }, motion: { pop: (el) => popped.push(el.textContent) } });
  app.keep("lm_cart_v2", [COLLAR, PLAYERA]);
  restore(app);
  assert.strictEqual(count.textContent, 3);
  assert.deepStrictEqual(popped, []);
  app.click(more(K1));
  assert.deepStrictEqual(popped, [4]);
});

test("atrás: los favoritos se releen en el contador y en los corazones que ya están", () => {
  const count = element();
  const hearts = ["vc-collar-azul", "allsaints-playera"].map((id) => {
    const h = element();
    h.dataset.fav = id;
    h.classList = { toggle: (name, on) => { if (name === "on") h.on = on; } };
    h.closest = (sel) => (sel === "[data-fav]" ? h : null);
    return h;
  });
  const app = cartPage({ favs: ["vc-collar-azul"], all: { ".js-fav-count": [count], "[data-fav]": hearts } });
  app.keep("lm_favs_v2", ["allsaints-playera"]);
  restore(app);
  assert.strictEqual(count.textContent, 1);
  assert.deepStrictEqual(hearts.map((h) => h.on), [false, true]);
  app.click(hearts[1]);   // se ve marcado: el toque lo quita
  assert.strictEqual(hearts[1].on, false);
  assert.strictEqual(count.textContent, "");
  assert.strictEqual(app.ctx.localStorage.getItem("lm_favs_v2"), "[]");
});

test("atrás: las rejillas no se vuelven a dibujar", () => {
  const g = recorder();
  const app = load({ ...SHOP, motion: g.motion });
  app.keep("lm_favs_v2", ["vc-collar-azul"]);
  restore(app);
  assert.strictEqual(g.calls.length, 1);
});

test("atrás: un pageshow normal no cambia nada", async () => {
  const slow = slowMotion();
  const count = element();
  const app = cartPage({ cart: [COLLAR, PLAYERA], all: { ".js-fav-count": [count] }, motion: slow.motion });
  app.click(remove(K1));
  app.keep("lm_cart_v2", [PULSO]);
  app.keep("lm_favs_v2", ["vc-collar-azul"]);
  app.$("#drawer-items").innerHTML = "sin repintar";
  count.textContent = "sin tocar";
  app.fire("pageshow", { persisted: false });
  assert.strictEqual(app.$("#drawer-items").innerHTML, "sin repintar");
  assert.strictEqual(count.textContent, "sin tocar");
  await finish(...slow.exits);   // la salida pendiente sigue su curso, con el carrito en memoria
  assert.deepStrictEqual(savedKeys(app), [K2]);
});

test("atrás: sin almacenamiento, la página restaurada conserva su carrito y sus favoritos", () => {
  const count = element();
  const app = cartPage({ cart: [COLLAR], favs: ["vc-collar-azul"], all: { ".js-fav-count": [count] } });
  app.ctx.localStorage.getItem = () => { throw new Error("SecurityError"); };
  restore(app);
  assert.deepStrictEqual(painted(app), [K1]);
  assert.strictEqual(count.textContent, 1);
});
