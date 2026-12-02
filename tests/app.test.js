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

function load({ url, page, cart = [], siteUrl }) {
  const loc = new URL(url);
  const els = new Map();
  const $ = (sel) => { if (!els.has(sel)) els.set(sel, element()); return els.get(sel); };
  const body = element();
  body.dataset.page = page;
  const opened = [];
  const storage = { lm_cart_v2: JSON.stringify(cart) };
  const ctx = {
    document: { body, title: "", querySelector: $, querySelectorAll: () => [], addEventListener() {} },
    location: { href: loc.href, protocol: loc.protocol, origin: loc.origin, pathname: loc.pathname, search: loc.search },
    localStorage: { getItem: (k) => storage[k] ?? null, setItem: (k, v) => { storage[k] = v; } },
    matchMedia: () => ({ matches: false }),
    addEventListener() {}, setTimeout: () => 0, clearTimeout() {},
    open: (u) => opened.push(u),
    FormData: class { constructor(form) { return Object.entries(form.fields); } },
    URL, URLSearchParams,
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read("data.js"), ctx);
  if (siteUrl !== undefined) ctx.STORE.siteUrl = siteUrl;
  vm.runInContext(read("app.js"), ctx);
  return { ctx, $, opened };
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
  assert.strictEqual(app.$("#result-count").textContent, "3 piezas");
  assert.match(app.$("#shop-title").innerHTML, />Alo</);
});
