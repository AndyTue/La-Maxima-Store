/* =========================================================
   LA MÁXIMA — Datos de la tienda
   Producto = nombre, marca, tallas, precio y fotos. Nada más.
   ========================================================= */

window.STORE = {
  name: "La Máxima",
  whatsapp: "529861227116",            // formato internacional sin + ni espacios
  whatsappLabel: "+52 986 122 7116",
  instagram: "la_maxima_store",
  location: "Tizimín, Yucatán, México",         // POR CONFIRMAR  
  // Cuando el sitio esté publicado, pon aquí su dirección (ej. "https://lamaxima.mx")
  // para que el pedido por WhatsApp incluya el link al producto.
  siteUrl: "",
};

/* Fotos de ambiente (de las páginas oficiales de cada marca, guardadas en assets/img).
   Reemplázalas por fotos propias cuando las tengas. */
window.MEDIA = {
  about:  "assets/img/about.webp",
  contactWa: "assets/img/contact-wa.webp",
  contactIg: "assets/img/contact-ig.webp",
  // Hero en tríptico: 3 marcas (slug de BRANDS) con una foto vertical de campaña cada una.
  heroPanels: [
    { brand: "essentials",   image: "assets/img/tri-essentials.webp",   alt: "Look Essentials con hoodie y pants negros" },
    { brand: "nude-project", image: "assets/img/tri-nude-project.webp", alt: "Hoodie Nude Project navy en la calle" },
    { brand: "denim-tears",  image: "assets/img/tri-denim-tears.webp",  alt: "Chamarra Denim Tears Cotton Wreath" },
  ],
};

/* logo: archivo/URL del logo oficial (se pinta en blanco). Vacío = nombre tipográfico.
   image: foto de un producto de esa marca (fondo de la tarjeta de marca). */
window.BRANDS = [
  { slug: "adidas",        name: "Adidas",        cls: "adidas",     logo: "", image: "assets/img/brand-adidas.webp" },
  { slug: "essentials",    name: "Essentials",    cls: "essentials", logo: "", image: "assets/img/brand-essentials.webp" },
  { slug: "alo",           name: "Alo",           cls: "alo",        logo: "assets/brands/alo.svg", image: "assets/img/brand-alo.webp" },
  { slug: "nude-project",  name: "Nude Project",  cls: "nude",       logo: "assets/brands/nude-project.svg", image: "assets/img/brand-nude-project.webp" },
  { slug: "van-cleef",     name: "Van Cleef",     cls: "vancleef",   logo: "https://upload.wikimedia.org/wikipedia/commons/0/06/Van_Cleef_Arpels_logo.svg", image: "assets/img/brand-van-cleef.webp" },
  { slug: "allsaints",     name: "AllSaints",     cls: "allsaints",  logo: "", image: "assets/img/brand-allsaints.webp" },
  { slug: "valley-dreams", name: "Valley Dreams", cls: "valley",     logo: "", image: "assets/img/brand-valley-dreams.webp" },
  { slug: "denim-tears",   name: "Denim Tears",   cls: "denim",      logo: "assets/brands/denim-tears.svg", image: "assets/img/brand-denim-tears.webp" },
];

window.CATEGORIES = [
  { slug: "playeras", name: "Playeras", image: "assets/img/cat-playeras.webp" },
  { slug: "hoodies",  name: "Hoodies",  image: "assets/img/cat-hoodies.webp" },
  { slug: "pants",    name: "Pants",    image: "assets/img/cat-pants.webp" },
  { slug: "joyeria",  name: "Joyería y accesorios", short: "Joyería", image: "assets/img/cat-joyeria.webp" },
  { slug: "chamarras", name: "Chamarras", image: "assets/img/cat-chamarras.webp" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];
const B = "https://basains.com/cdn/shop/files/";
const W = "&width=1000";
const C = "https://cdn.shopify.com/s/files/1/0680/1634/1289/files/";
/* Fotos de producto sin fondo (recortadas) guardadas en assets/products/<id>-<n>.webp.
   "photo" es la foto original en línea: se manda en el pedido por WhatsApp. */
const LOCAL = (id, n) => Array.from({ length: n }, (_, i) => `assets/products/${id}-${i + 1}.webp`);

const VC_DESC_PULSO = ["Pulso tipo Van Cleef de plata .925 con baño de oro de 18 quilates.", "Full set: se entrega con estuche, caja protectora, bolsa y certificado."];
const VC_DESC_COLLAR = ["Collar tipo Van Cleef de plata .925 con baño de oro de 18 quilates.", "Full set: se entrega con estuche, caja protectora, bolsa y certificado."];

/* Adidas Año Nuevo Chino: un producto por color. "onOrder" = tallas que se surten bajo pedido. */
const CNY = (key, color, n) => ({
  id: `adidas-cny-${key}`,
  name: `Adidas Jacket Año Nuevo Chino ${color}`,
  brand: "adidas", category: "chamarras", price: 1499, sizes: ["S", "M", "L", "XL"], onOrder: ["XL"], raw: true, light: true,
  desc: [
    "Chamarra Adidas edición Año Nuevo Chino: el clásico track jacket deportivo combinado con broches de nudo inspirados en la vestimenta tradicional china.",
    "Corte holgado y unisex, cuello alto, cierre al frente, las 3 franjas en las mangas, logo Trefoil en el pecho, bolsas laterales y elástico en puños y cintura.",
    "Tallas S, M y L. Talla XL disponible bajo pedido.",
  ],
  images: LOCAL(`adidas-cny-${key}`, n),
});

/* Denim Tears The Cotton Wreath Hoodie: un producto por color. */
const DT_HOODIE = (key, color) => ({
  id: `denim-tears-wreath-hoodie-${key}`,
  name: `The Cotton Wreath Hoodie ${color}`,
  brand: "denim-tears", category: "hoodies", price: 1799, sizes: SIZES, raw: true,
  desc: [
    "The Cotton Wreath Hoodie de Denim Tears: la sudadera con las coronas de algodón que identifican a la marca fundada por Tremaine Emory, un diseño que hace referencia a la historia del algodón y de la diáspora africana.",
    "Estampado Cotton Wreath repartido en el frente, las mangas y la capucha. Capucha sin cordones, bolsa tipo canguro y elástico en puños y cintura.",
    "Corte holgado y unisex. Tallas XS, S, M, L y XL.",
  ],
  images: LOCAL(`denim-tears-wreath-hoodie-${key}`, 1),
});

/* Denim Tears The Cotton Wreath Short: un producto por color. */
const DT_SHORT = (key, color) => ({
  id: `denim-tears-wreath-short-${key}`,
  name: `The Cotton Wreath Short ${color}`,
  brand: "denim-tears", category: "pants", price: 1799, sizes: SIZES, raw: true,
  desc: [
    "The Cotton Wreath Short de Denim Tears: el short deportivo con las coronas de algodón que identifican a la marca fundada por Tremaine Emory, un diseño que hace referencia a la historia del algodón y de la diáspora africana.",
    "Estampado Cotton Wreath en color blanco sobre el frente, cintura elástica y largo cerca de la rodilla. Combina con The Cotton Wreath Hoodie para armar el conjunto.",
    "Corte holgado y unisex. Tallas XS, S, M, L y XL.",
  ],
  images: LOCAL(`denim-tears-wreath-short-${key}`, 1),
});

/* Denim Tears The Cotton Wreath Pants: un producto por color.
   La primera foto es el recorte sin fondo; las demás son con modelo. */
const DT_PANTS = (key, color, n) => ({
  id: `denim-tears-wreath-pants-${key}`,
  name: `The Cotton Wreath Pants ${color}`,
  brand: "denim-tears", category: "pants", price: 1799, sizes: SIZES,
  desc: [
    "The Cotton Wreath Pants de Denim Tears: el pants deportivo con las coronas de algodón que identifican a la marca fundada por Tremaine Emory, un diseño que hace referencia a la historia del algodón y de la diáspora africana.",
    "Estampado Cotton Wreath a lo largo de las piernas, cintura elástica con cordón, bolsas laterales y puños elásticos en los tobillos. Combina con The Cotton Wreath Hoodie para armar el conjunto.",
    "Corte holgado y unisex. Tallas XS, S, M, L y XL.",
  ],
  images: LOCAL(`denim-tears-wreath-pants-${key}`, n),
});

window.PRODUCTS = [
  // ——— Denim Tears ———
  DT_HOODIE("negro", "Negro"),
  DT_HOODIE("gris", "Gris"),
  DT_HOODIE("morado", "Morado"),
  DT_HOODIE("rojo", "Rojo"),
  DT_HOODIE("naranja", "Naranja"),
  DT_HOODIE("azul", "Azul"),
  DT_HOODIE("verde", "Verde"),
  DT_HOODIE("negro-tonal", "Negro Tonal"),
  DT_HOODIE("azul-celeste", "Azul Celeste"),
  DT_HOODIE("rosa", "Rosa"),
  DT_PANTS("negro", "Negro", 4),
  DT_PANTS("negro-tonal", "Negro Tonal", 6),
  DT_PANTS("azul-celeste", "Azul Celeste", 6),
  DT_PANTS("rosa", "Rosa", 6),
  DT_SHORT("gris", "Gris"),
  DT_SHORT("azul-celeste", "Azul Celeste"),
  DT_SHORT("rosa", "Rosa"),
  // ——— Adidas · Año Nuevo Chino ———
  CNY("guinda", "Guinda", 7),
  CNY("azul", "Azul", 2),
  CNY("verde", "Verde Olivo", 7),
  CNY("gris", "Gris", 7),
  CNY("negra", "Negro", 4),
  CNY("blanca", "Blanco", 4),
  CNY("celeste", "Azul Celeste", 2),
  {
    id: "allsaints-blanca-underground",
    name: "Playera AllSaints Blanca Underground",
    brand: "allsaints", category: "playeras", price: 1399, sizes: SIZES,
    photo: B + "2_37980403-bcb2-4623-9ad9-db7c291f3603.png?v=1753222712" + W,
    images: LOCAL("allsaints-blanca-underground", 6),
  },
  {
    id: "allsaints-negra-underground",
    name: "Playera AllSaints Negra Underground",
    brand: "allsaints", category: "playeras", price: 1399, sizes: SIZES,
    photo: B + "2_5a6a63ae-83b1-44cb-bdcb-182243fa63c4.png?v=1753222105" + W,
    images: LOCAL("allsaints-negra-underground", 6),
  },
  {
    id: "allsaints-blanca-redact",
    name: "Playera AllSaints Blanca Redact",
    brand: "allsaints", category: "playeras", price: 1399, sizes: SIZES,
    photo: B + "1_ba5e9790-7b3e-4812-8113-4af051501aaf.png?v=1753222500" + W,
    images: LOCAL("allsaints-blanca-redact", 6),
  },
  {
    id: "allsaints-playera",
    name: "Playera AllSaints",
    brand: "allsaints", category: "playeras", price: 1399, sizes: SIZES,
    photo: "https://www.novaclubmx.com/cdn/shop/files/allsaints_3.1.png?v=1751587117" + W,
    images: LOCAL("allsaints-playera", 2),
  },
  // ——— Nude Project (nude-project.com / fashiontreatsmx.com) ———
  {
    id: "nude-project-ronaldinho",
    name: "Playera Nude Project Ronaldinho",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-ronaldinho", 3),
  },
  {
    id: "nude-project-peach-blanca",
    name: "Playera Nude Project Peach Blanca",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-peach-blanca", 5),
  },
  {
    id: "nude-project-tennis-blanca",
    name: "Playera Nude Project Tennis Blanca",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-tennis-blanca", 5),
  },
  {
    id: "nude-project-cocktail-blanca",
    name: "Playera Nude Project Cocktail Blanca",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-cocktail-blanca", 5),
  },
  {
    id: "nude-project-belfort-blanca",
    name: "Playera Nude Project Belfort Blanca",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-belfort-blanca", 5),
  },
  {
    id: "nude-project-greene-blanca",
    name: "Playera Nude Project Greene Blanca",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-greene-blanca", 5),
  },
  {
    id: "nude-project-global-soon-gris",
    name: "Playera Nude Project Global Soon Gris Oscuro",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-global-soon-gris", 5),
  },
  {
    id: "nude-project-xoxo-marshmallow",
    name: "Playera Nude Project Xoxo Marshmallow",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-xoxo-marshmallow", 5),
  },
  {
    id: "nude-project-cherry",
    name: "Playera Nude Project Cherry",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-cherry", 2),
  },
  {
    id: "nude-project-culture-negra",
    name: "Playera Nude Project Culture Negra",
    brand: "nude-project", category: "playeras", price: 1499, sizes: SIZES,
    images: LOCAL("nude-project-culture-negra", 2),
  },
  // ——— Alo (mrshoesaccessories.com) ———
  {
    id: "alo-accolade-hoodie-black",
    name: "Hoodie Alo Accolade Negro",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES,
    photo: C + "28_fce92c2c-4df5-4cbe-8f79-d24e073a6b30.png?v=1767642576",
    images: LOCAL("alo-accolade-hoodie-black", 3),
  },
  {
    id: "alo-accolade-hoodie-espresso",
    name: "Hoodie Alo Accolade Espresso",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES,
    photo: C + "28_8c854618-5c28-49dc-be27-57b3249f3556.png?v=1767643819",
    images: LOCAL("alo-accolade-hoodie-espresso", 3),
  },
  {
    id: "alo-accolade-hoodie-navy",
    name: "Hoodie Alo Accolade Navy",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES,
    photo: C + "28_a68f3600-592f-4a72-ab51-da94faec9835.png?v=1767644489",
    images: LOCAL("alo-accolade-hoodie-navy", 3),
  },
  // ——— Van Cleef · joyería (fotos originales, sin recorte de fondo) ———
  {
    id: "vc-collar-oro-negro",
    name: "Collar Van Cleef Oro y Negro",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-oro-negro", 2),
  },
  {
    id: "vc-collar-azul",
    name: "Collar Van Cleef Azul",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-azul", 1),
  },
  {
    id: "vc-collar-blanco",
    name: "Collar Van Cleef Blanco",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-blanco", 2),
  },
  {
    id: "vc-collar-blanco-negro",
    name: "Collar Van Cleef Blanco y Negro",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-blanco-negro", 1),
  },
  {
    id: "vc-pulso-gris",
    name: "Pulso Van Cleef Gris",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-gris", 1),
  },
  {
    id: "vc-pulso-negro-blanco",
    name: "Pulso Van Cleef Negro y Blanco",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-negro-blanco", 1),
  },
  {
    id: "vc-pulso-negro",
    name: "Pulso Van Cleef Negro",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-negro", 1),
  },
  {
    id: "vc-pulso-oro-azul",
    name: "Pulso Van Cleef Oro y Azul",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-azul", 1),
  },
  {
    id: "vc-pulso-oro-negro",
    name: "Pulso Van Cleef Oro y Negro",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-negro", 1),
  },
  {
    id: "vc-pulso-oro-verde",
    name: "Pulso Van Cleef Oro y Verde",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-verde", 1),
  },
  {
    id: "vc-pulso-plata",
    name: "Pulso Van Cleef Plata",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-plata", 1),
  },
  {
    id: "vc-pulso-purpura",
    name: "Pulso Van Cleef Púrpura",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-purpura", 1),
  },
  {
    id: "vc-pulso-verde",
    name: "Pulso Van Cleef Verde",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-verde", 1),
  },
];
