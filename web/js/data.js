/* =========================================================
   LA MÁXIMA — Datos de la tienda
   Producto = nombre, marca, tallas, precio y fotos. Nada más.
   ========================================================= */

window.STORE = {
  name: "La Máxima",
  whatsapp: "529861227116",            // formato internacional sin + ni espacios
  whatsappLabel: "+52 986 122 7116",
  instagram: "la_maxima_store",
  instagramCleaning: "la_maxima_cleaning",
  location: "Tizimín, Yucatán, México",         // POR CONFIRMAR  
  // Cuando el sitio esté publicado, pon aquí su dirección (ej. "https://lamaxima.mx")
  // para que el pedido por WhatsApp incluya el link al producto.
  siteUrl: "",
};

/* Fotos de ambiente (de las páginas oficiales de cada marca, guardadas en assets/img).
   Reemplázalas por fotos propias cuando las tengas. */
window.MEDIA = {
  about:  "assets/img/about.webp",
  // Carrusel del hero: una foto por marca (slug de BRANDS), siempre de un producto del catálogo.
  // "pos" = parte de la foto que se conserva al recortar (horizontal vertical).
  // "sky" = color del fondo de la foto: la baja un poco para que el menú no tape la cara.
  heroPanels: [
    { brand: "essentials",   image: "assets/products/essentials-hoodie-light-oatmeal-5.webp",   alt: "Hoodie Essentials SS22 Light Oatmeal, espalda", sky: "#fefefe" },
    { brand: "nude-project", image: "assets/products/nude-project-xoxo-marshmallow-3.webp",     alt: "Playera Nude Project XOXO Marshmallow, espalda" },
    { brand: "denim-tears",  image: "assets/products/denim-tears-wreath-pants-negro-2.webp",    alt: "The Cotton Wreath Pants negro con hoodie a juego", sky: "#e8e7e5" },
    { brand: "adidas",       image: "assets/products/adidas-cny-guinda-2.webp",                 alt: "Adidas Jacket Año Nuevo Chino rosado" },
    { brand: "allsaints",    image: "assets/products/allsaints-negra-underground-5.webp",       alt: "Playera AllSaints Underground negra, espalda" },
    { brand: "alo",          image: "assets/products/alo-accolade-crew-vintage-pink-3.webp",    alt: "Sudadera Alo Accolade Vintage Pink", sky: "#ffffff" },
    { brand: "van-cleef",    image: "assets/products/vc-pulso-oro-verde-1.webp",                alt: "Pulso Van Cleef oro y verde", pos: "50% 50%" },
  ],
};

/* logo: archivo/URL del logo oficial (se pinta en blanco). Vacío = nombre tipográfico.
   image: foto de un producto en venta de esa marca (fondo de la tarjeta de marca). */
window.BRANDS = [
  { slug: "adidas",        name: "Adidas",        cls: "adidas",     logo: "", image: "assets/products/adidas-cny-guinda-3.webp" },
  { slug: "essentials",    name: "Essentials",    cls: "essentials", logo: "", image: "assets/products/essentials-hoodie-gris-4.webp" },
  { slug: "alo",           name: "Alo",           cls: "alo",        logo: "assets/brands/alo.svg", image: "assets/products/alo-accolade-hoodie-black-1.webp" },
  { slug: "nude-project",  name: "Nude Project",  cls: "nude",       logo: "assets/brands/nude-project.svg", image: "assets/products/nude-project-greene-blanca-4.webp" },
  { slug: "van-cleef",     name: "Van Cleef",     cls: "vancleef",   logo: "https://upload.wikimedia.org/wikipedia/commons/0/06/Van_Cleef_Arpels_logo.svg", image: "assets/img/brand-van-cleef.webp" },
  { slug: "allsaints",     name: "AllSaints",     cls: "allsaints",  logo: "", image: "assets/products/allsaints-negra-underground-3.webp" },
  { slug: "valley-dreams", name: "Valley Dreams", cls: "valley",     logo: "", image: "assets/img/brand-valley-sea-cluster.webp" },
  { slug: "denim-tears",   name: "Denim Tears",   cls: "denim",      logo: "assets/brands/denim-tears.svg", image: "assets/img/brand-denim-tears.webp" },
  { slug: "polo-ralph-lauren", name: "Polo Ralph Lauren", cls: "polo", logo: "", image: "assets/products/polo-hoodie-zip-gris-1.webp" },
];

/* image: foto de un producto en venta (chamarras: tres fotos del catálogo en fila). pos: parte de la foto que se conserva al recortar. */
window.CATEGORIES = [
  { slug: "playeras", name: "Playeras", image: "assets/products/nude-project-peach-blanca-3.webp", pos: "50% 82%" },
  { slug: "hoodies",  name: "Hoodies",  image: "assets/products/essentials-hoodie-light-oatmeal-5.webp", pos: "50% 40%" },
  { slug: "pants",    name: "Pants",    image: "assets/products/essentials-pants-track-negro-1.webp", pos: "50% 40%" },
  { slug: "joyeria",  name: "Joyería y accesorios", short: "Joyería", image: "assets/products/vc-pulso-oro-verde-1.webp", pos: "25% 48%" },
  { slug: "shorts",   name: "Shorts",   image: "assets/products/valley-short-jorts-negro-1.webp", pos: "50% 38%" },
  { slug: "chamarras", name: "Chamarras", image: "assets/img/cat-chamarras-fila.webp", pos: "50% 50%" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];
const B = "https://basains.com/cdn/shop/files/";
const W = "&width=1000";
const C = "https://cdn.shopify.com/s/files/1/0680/1634/1289/files/";
/* Fotos de producto con su fondo ("raw"; "light" si es claro) en assets/products/<id>-<n>.webp.
   "photo" es la foto original en línea: solo referencia, la tienda no la usa. */
const LOCAL = (id, n) => Array.from({ length: n }, (_, i) => `assets/products/${id}-${i + 1}.webp`);

/* Nude Project: la foto principal es la espalda (archivo -2), donde va el estampado. */
const ESPALDA = (id, n) => {
  const [frente, espalda, ...resto] = LOCAL(id, n);
  return [espalda, frente, ...resto];
};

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
  brand: "denim-tears", category: "shorts", price: 1799, sizes: SIZES, raw: true,
  desc: [
    "The Cotton Wreath Short de Denim Tears: el short deportivo con las coronas de algodón que identifican a la marca fundada por Tremaine Emory, un diseño que hace referencia a la historia del algodón y de la diáspora africana.",
    "Estampado Cotton Wreath en color blanco sobre el frente, cintura elástica y largo cerca de la rodilla. Combina con The Cotton Wreath Hoodie para armar el conjunto.",
    "Corte holgado y unisex. Tallas XS, S, M, L y XL.",
  ],
  images: LOCAL(`denim-tears-wreath-short-${key}`, 1),
});

/* Denim Tears The Cotton Wreath Pants: un producto por color.
   La primera foto es la prenda sola; las demás son con modelo. */
const DT_PANTS = (key, color, n) => ({
  id: `denim-tears-wreath-pants-${key}`,
  name: `The Cotton Wreath Pants ${color}`,
  brand: "denim-tears", category: "pants", price: 1799, sizes: SIZES, raw: true, light: true,
  desc: [
    "The Cotton Wreath Pants de Denim Tears: el pants deportivo con las coronas de algodón que identifican a la marca fundada por Tremaine Emory, un diseño que hace referencia a la historia del algodón y de la diáspora africana.",
    "Estampado Cotton Wreath a lo largo de las piernas, cintura elástica con cordón, bolsas laterales y puños elásticos en los tobillos. Combina con The Cotton Wreath Hoodie para armar el conjunto.",
    "Corte holgado y unisex. Tallas XS, S, M, L y XL.",
  ],
  images: LOCAL(`denim-tears-wreath-pants-${key}`, n),
});

/* Alo Fleece cuello redondo: un producto por color. */
const BH = "https://cdn.shopify.com/s/files/1/0531/1017/7990/files/";
const AFV = "https://cdn.shopify.com/s/files/1/0684/6906/3816/files/";
const ALO_FLEECE = (key, color, foto) => ({
  id: `alo-fleece-crew-${key}`,
  name: `Sudadera Alo Fleece ${color}`,
  brand: "alo", category: "hoodies", price: 999, sizes: ["S", "M", "L", "XL"], raw: true, light: true,
  desc: [
    "Sudadera Alo de cuello redondo en fleece 100% algodón, con el logo de silicona en el pecho izquierdo.",
    "Cuello, puños y bajo acanalados. Unisex y lavable en máquina. Tallas S, M, L y XL ",
  ],
  photo: BH + foto,
  images: LOCAL(`alo-fleece-crew-${key}`, 5),
});

/* Essentials Fear of God: un producto por modelo y color.
   Las fotos van con su fondo claro original ("raw" + "light").
   El precio de cada uno es el número que va después del nombre, en pesos y sin "$" ni comas. */
const ESSENTIALS = (key, name, price, n, photo, desc) => ({
  id: `essentials-hoodie-${key}`,
  name,
  brand: "essentials", category: "hoodies", price, sizes: SIZES, raw: true, light: true,
  desc: [desc[0], desc[1], "Tallas XS, S, M, L y XL."],
  photo,
  images: LOCAL(`essentials-hoodie-${key}`, n),
});
// Playeras, shorts y pants Essentials (tallas XS a XL, igual que los hoodies).
const ESS_ROPA = (tipo, key, name, price, n, photo, desc) => ({
  ...ESSENTIALS(key, name, price, n, photo, desc),
  id: `essentials-${tipo}-${key}`,
  category: { playera: "playeras", short: "shorts", pants: "pants" }[tipo],
  images: LOCAL(`essentials-${tipo}-${key}`, n),
});
const BAS = "https://cdn.shopify.com/s/files/1/0818/2461/2661/files/";
const FF = "https://cdn-images.farfetch-contents.com/";
const PULLOVER = "Algodón de peso pesado tipo French terry, capucha doble, hombros caídos, bolsa canguro y puños y bajo acanalados. Corte oversize y unisex.";

/* Valley Dreams (Vale Forever). El precio es el número después del nombre; fotos con fondo claro. */
const VALLEY = (id, name, category, price, n, photo, desc) => ({
  id: `valley-${id}`,
  name, brand: "valley-dreams", category, price, sizes: ["S", "M", "L", "XL"], raw: true, light: true,
  desc: [...desc, "Tallas S, M, L y XL."],
  photo,
  images: LOCAL(`valley-${id}`, n),
});
const SHORT = (key, name, price, n, photo, desc) => VALLEY(`short-jorts-${key}`, name, "shorts", price, n, photo, desc);
const HOODIE = (key, name, price, n, photo, desc) => VALLEY(`hoodie-${key}`, name, "hoodies", price, n, photo, desc);
const TEE = (key, name, price, n, photo, desc) => VALLEY(`playera-${key}`, name, "playeras", price, n, photo, desc);
const KV = "https://cdn.shopify.com/s/files/1/0620/3703/3050/files/";
const JORTS = "Parches bordados en todo el frente y el logo Valley en letras aplicadas con pedrería. Cinturilla con cordón y presillas, largo cerca de la rodilla.";

/* Polo Ralph Lauren: un producto por color. El precio es el número después del nombre. */
const POLO = (key, name, price, photo, desc) => ({
  id: `polo-hoodie-zip-${key}`,
  name, brand: "polo-ralph-lauren", category: "hoodies", price, sizes: ["S", "M", "L", "XL"], raw: true, light: true,
  desc: [desc, "Capucha con cordones, bolsas al frente y puños y bajo acanalados. Algodón, unisex.", "Tallas S, M, L y XL."],
  photo,
  images: LOCAL(`polo-hoodie-zip-${key}`, 7),
});
const ML = "https://http2.mlstatic.com/D_NQ_NP_2X_";
const ML_FIN = "_112026-F-ralph-lauren-hoodie-cremallera-capucha-gris.webp";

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
  CNY("guinda", "Rosado", 7),
  CNY("azul", "Azul", 2),
  CNY("verde", "Verde Olivo", 7),
  CNY("gris", "Gris", 7),
  CNY("negra", "Negro", 4),
  CNY("blanca", "Blanco", 4),
  CNY("celeste", "Azul Celeste", 2),
  {
    id: "allsaints-blanca-underground",
    name: "Playera AllSaints Blanca Underground",
    brand: "allsaints", category: "playeras", price: 1299, sizes: SIZES, raw: true, light: true,
    photo: B + "2_37980403-bcb2-4623-9ad9-db7c291f3603.png?v=1753222712" + W,
    images: LOCAL("allsaints-blanca-underground", 6),
  },
  {
    id: "allsaints-negra-underground",
    name: "Playera AllSaints Negra Underground",
    brand: "allsaints", category: "playeras", price: 1299, sizes: SIZES, raw: true, light: true,
    photo: B + "2_5a6a63ae-83b1-44cb-bdcb-182243fa63c4.png?v=1753222105" + W,
    images: LOCAL("allsaints-negra-underground", 6),
  },
  {
    id: "allsaints-blanca-redact",
    name: "Playera AllSaints Blanca Redact",
    brand: "allsaints", category: "playeras", price: 1299, sizes: SIZES, raw: true, light: true,
    photo: B + "1_ba5e9790-7b3e-4812-8113-4af051501aaf.png?v=1753222500" + W,
    images: LOCAL("allsaints-blanca-redact", 6),
  },
  {
    id: "allsaints-playera",
    name: "Playera AllSaints",
    brand: "allsaints", category: "playeras", price: 1299, sizes: SIZES, raw: true, light: true,
    photo: "https://www.novaclubmx.com/cdn/shop/files/allsaints_3.1.png?v=1751587117" + W,
    images: LOCAL("allsaints-playera", 2),
  },
  // ——— Nude Project (nude-project.com / fashiontreatsmx.com) ———
  {
    id: "nude-project-peach-blanca",
    name: "Playera Nude Project Peach Blanca",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-peach-blanca", 5),
  },
  {
    id: "nude-project-tennis-blanca",
    name: "Playera Nude Project Tennis Blanca",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-tennis-blanca", 5),
  },
  {
    id: "nude-project-cocktail-blanca",
    name: "Playera Nude Project Cocktail Blanca",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-cocktail-blanca", 5),
  },
  {
    id: "nude-project-belfort-blanca",
    name: "Playera Nude Project Belfort Blanca",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-belfort-blanca", 5),
  },
  {
    id: "nude-project-greene-blanca",
    name: "Playera Nude Project Greene Blanca",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-greene-blanca", 5),
  },
  {
    id: "nude-project-global-soon-gris",
    name: "Playera Nude Project Global Soon Gris Oscuro",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-global-soon-gris", 5),
  },
  {
    id: "nude-project-xoxo-marshmallow",
    name: "Playera Nude Project Xoxo Marshmallow",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-xoxo-marshmallow", 5),
  },
  {
    id: "nude-project-cherry",
    name: "Playera Nude Project Cherry",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-cherry", 2),
  },
  {
    id: "nude-project-culture-negra",
    name: "Playera Nude Project Culture Negra",
    brand: "nude-project", category: "playeras", price: 1399, sizes: SIZES, raw: true,
    images: ESPALDA("nude-project-culture-negra", 2).map((src) => src.replace("-1.webp", "-1.webp?v=2")), // el frente se corrigió
  },
  // ——— Alo (mrshoesaccessories.com) ———
  {
    id: "alo-accolade-hoodie-black",
    name: "Hoodie Alo Accolade Negro",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    photo: C + "28_fce92c2c-4df5-4cbe-8f79-d24e073a6b30.png?v=1767642576",
    images: LOCAL("alo-accolade-hoodie-black", 3),
  },
  {
    id: "alo-accolade-hoodie-espresso",
    name: "Hoodie Alo Accolade Espresso",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    photo: C + "28_8c854618-5c28-49dc-be27-57b3249f3556.png?v=1767643819",
    images: LOCAL("alo-accolade-hoodie-espresso", 3),
  },
  {
    id: "alo-accolade-hoodie-navy",
    name: "Hoodie Alo Accolade Navy",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    photo: C + "28_a68f3600-592f-4a72-ab51-da94faec9835.png?v=1767644489",
    images: LOCAL("alo-accolade-hoodie-navy", 3),
  },
  // ——— Alo · sudaderas cuello redondo (brandahub.com) ———
  ALO_FLEECE("navy", "Navy", "48_d06c8699-e4eb-45bd-a080-1e115fe8155c.jpg?v=1779729989"),
  ALO_FLEECE("black", "Negro", "54_7c3f3078-59a4-4b67-837c-fcb18c705e32.jpg?v=1779729916"),
  ALO_FLEECE("brown", "Café", "84_7588d051-688e-4ce4-a954-7a2c6fd6cbc9.jpg?v=1779729470"),
  ALO_FLEECE("beige", "Beige", "18_ba1c80e3-5309-4380-ad31-ab3b5f5faecb.jpg?v=1779729765"),
  // ——— Alo · quarter zip y pantalón ———
  {
    id: "alo-quarter-zip-negro",
    name: "Sudadera Alo Accolade Quarter Zip Negra",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    desc: ["Sudadera Alo Accolade de medio cierre en negro.", "Cuello alto, corte boxy oversized y french terry con interior afelpado.", "Tallas XS, S, M, L y XL."],
    photo: FF + "36/59/57/45/36595745_68604554_1000.jpg",
    images: LOCAL("alo-quarter-zip-negro", 3),
  },
  {
    id: "alo-pants-cafe",
    name: "Pants Alo Yoga Café",
    brand: "alo", category: "pants", price: 999, sizes: SIZES, raw: true, light: true,
    desc: ["Pantalón Alo Yoga en café espresso, holgado y de pierna recta.", "Pliegues al frente, pretina elástica con logo y tejido ligero con elasticidad.", "Tallas XS, S, M, L y XL."],
    photo: "https://arella.com.mx/wp-content/uploads/2026/12/439.jpeg",
    images: LOCAL("alo-pants-cafe", 2),
  },
  // ——— Essentials Fear of God ———
  ESSENTIALS("gris", "Hoodie Essentials SS22 Gris", 650, 5, BAS + "2_2a2dc8ea-ab61-411c-bc55-851a4161534f.png?v=1781504950" + W, [
    "Hoodie Fear of God Essentials SS22 en gris jaspeado, con el logo en negro al pecho y en grande en la espalda.",
    PULLOVER,
  ]),
  ESSENTIALS("stretch-limo", "Hoodie Essentials SS22 Stretch Limo", 650, 4, BAS + "2_ad861f36-6119-49b3-96bf-a7e4855da719.png?v=1781503925" + W, [
    "Hoodie Fear of God Essentials SS22 en Stretch Limo, un gris muy oscuro casi negro, con el logo tono sobre tono al pecho y en la espalda.",
    PULLOVER,
  ]),
  ESSENTIALS("light-oatmeal", "Hoodie Essentials SS22 Light Oatmeal", 650, 5, BAS + "2_8f00c851-a7a6-4f44-857d-4cbb447e8936.png?v=1781504591" + W, [
    "Hoodie Fear of God Essentials SS22 en Light Oatmeal, un avena claro jaspeado, con el logo en negro al pecho y en grande en la espalda.",
    PULLOVER,
  ]),
  ESSENTIALS("negro", "Hoodie Essentials SS24 Negro", 750, 3, FF + "27/35/86/22/27358622_98238796_1000.jpg", [
    "Hoodie Fear of God Essentials en negro, con el logo en blanco al pecho y en grande en la espalda.",
    "100% algodón, capucha clásica, hombros caídos y manga larga.",
  ]),
  ESSENTIALS("zip-negro", "Hoodie Essentials SS25 Zip Negro", 750, 4, FF + "39/15/31/66/39153166_97333054_1000.jpg", [
    "Hoodie Fear of God Essentials con cierre completo en negro, liso al frente y con el logo estampado en la espalda.",
    "80% algodón y 20% poliéster, capucha clásica, dos bolsas al frente y puños y bajo acanalados.",
  ]),
  ESSENTIALS("zip-homestead", "Hoodie Essentials SS25 Zip Homestead Heather", 750, 2, "https://cdn.shopify.com/s/files/1/1003/3354/files/192AS262072F_CLASSIC_FIT_FLEECE_ZIP_UP_HOODIE-HOMESTEAD_HEATHER_1_cd3fa6c0-d0da-4f0d-9968-90422fccfa56.jpg?v=1776264814" + W, [
    "Hoodie Fear of God Essentials SS26 con cierre completo en Homestead Heather, un café jaspeado, con el logo suave al tacto en la espalda.",
    "Fleece grueso de 380 g/m², capucha de doble capa, bolsas laterales, puños y bajo acanalados y etiqueta de goma en capucha y manga.",
  ]),
  ESSENTIALS("zip-heather-stone", "Hoodie Essentials SS25 Zip Heather Stone", 750, 2, "https://images.stockx.com/images/Fear-of-God-Essentials-Womens-Classic-Fleece-Zip-Up-Hoodie-FW25-Heather-Stone-2.jpg?fit=fill&bg=FFFFFF&w=1000", [
    "Hoodie Fear of God Essentials FW25 de mujer con cierre completo en Heather Stone, un beige claro jaspeado, con el logo tono sobre tono en la espalda.",
    "Fleece con capucha, bolsas al frente, puños y bajo acanalados y etiqueta Essentials en la manga.",
  ]),
  ESSENTIALS("lavanda", "Hoodie Essentials Heavy Fleece Lavanda", 750, 6, "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dweb328230/product_images/0192468680010NEW_00_192.jpg?sw=1000", [
    "Hoodie Essentials Heavy Fleece en lavanda.",
    "Gráfico Fear of God Fraternity al frente, 100% algodón de peso pesado.",
  ]),
  ESSENTIALS("crimson", "Hoodie Essentials Heavy Fleece Crimson", 750, 6, "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dw5ed2e7ef/product_images/0192468680009NEW_00_152.jpg?sw=1000", [
    "Hoodie Essentials Heavy Fleece en rojo vino.",
    "Gráfico Fear of God Fraternity al frente, 100% algodón de peso pesado.",
  ]),
  ESSENTIALS("military", "Hoodie Essentials Military Verde", 750, 2, "https://cdn.shopify.com/s/files/1/0833/7902/8268/files/Fear-of-God-Essentials-Fear-of-God-Essentials-Military-Hoodie-Kleding-SNEAQS-1.jpg?v=1792107527&width=1000", [
    "Hoodie Essentials en verde militar.",
    "Estampado Fear of God Essentials al pecho, felpa de 480 g/m² y corte relajado.",
  ]),
  ESSENTIALS("verde", "Hoodie Essentials Verde Menta", 750, 4, "https://http2.mlstatic.com/D_NQ_NP_2X_669601-MLM122966357809_122026-F-hoodie-essentials-para-hombre-0233.webp", [
    "Hoodie Essentials en verde menta.",
    "Letras Essentials tono sobre tono, capucha y bolsa frontal.",
  ]),
  ESSENTIALS("beige", "Hoodie Essentials Beige", 750, 5, "https://http2.mlstatic.com/D_NQ_NP_2X_953959-MLM110722795668_052026-F-sudadera-hoodie-essentials-fear-of-good-100-original-s24.webp", [
    "Hoodie Essentials en beige claro.",
    "80% algodón y 20% poliéster, corte oversized.",
  ]),
  ESSENTIALS("shell", "Hoodie Essentials Shell Blanco", 750, 6, "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dw8c9d646c/product_images/0192250500678NEW_00_059.jpg?sw=1000", [
    "Hoodie Essentials Shell Fleece en blanco hueso.",
    "Gráfico Fear of God al frente, 80% algodón y 20% poliéster.",
  ]),
  ESS_ROPA("short", "homestead", "Short Essentials Classic Homestead Heather", 450, 5, "https://cdn.shopify.com/s/files/1/1003/3354/files/160AS262012F_SOCCER_FLEECE_SHORTS-HOMESTEAD_HEATHER_1_3ab5a1bd-1de6-43f9-9fc4-3f5d75ab703b.jpg?v=1776282678&width=1000", [
    "Short Essentials Classic en café jaspeado.",
    "Felpa de 380 g/m², logo suave al tacto en la pierna y cintura elástica con cordón.",
  ]),
  ESS_ROPA("short", "vintage-black", "Short Essentials Classic Negro Vintage", 450, 5, "https://cdn.shopify.com/s/files/1/1003/3354/files/160AS262011F_CLASSIC_SHORT-VINTAGE_BLACK_1.jpg?v=1776265380&width=1000", [
    "Short Essentials Classic en negro vintage.",
    "Felpa de 380 g/m², logo suave al tacto en la pierna y cintura elástica con cordón.",
  ]),
  ESS_ROPA("short", "logo-negro", "Short Essentials Logo Track Negro", 450, 3, FF + "32/24/69/88/32246988_62181157_1000.jpg", [
    "Short Essentials Logo Track en negro.",
    "Detalle de logo, cintura elástica y cordón ajustable.",
  ]),
  ESS_ROPA("short", "oatmeal", "Short Essentials SS22 Light Oatmeal", 450, 2, "https://cdn.shopify.com/s/files/1/2999/5106/files/FearofGodEssentialsSweatshort_SS22_LightOatmeal.png?v=1766059181&width=1000", [
    "Short Essentials SS22 en light oatmeal.",
    "Letras reflejantes en la pierna, dos bolsas laterales y una trasera.",
  ]),
  ESS_ROPA("pants", "fleece-cafe", "Pants Essentials Fleece Café", 750, 5, FF + "27/65/68/30/27656830_57449873_1000.jpg", [
    "Pants Essentials de felpa en café claro.",
    "Cintura elástica con cordón y dos bolsas laterales.",
  ]),
  ESS_ROPA("pants", "logo-oatmeal", "Pants Essentials Logo Oatmeal", 750, 5, FF + "18/50/46/39/18504639_39891613_1000.jpg", [
    "Pants Essentials en color avena.",
    "Logo estampado en la pierna, cintura y tobillos elásticos.",
  ]),
  ESS_ROPA("pants", "track-negro", "Pants Essentials Track Negro", 750, 3, FF + "27/35/86/24/27358624_57320974_1000.jpg", [
    "Pants Essentials Track en negro.",
    "Logo lateral, cintura elástica con cordón y dos bolsas.",
  ]),
  ESS_ROPA("pants", "flare-negro", "Pants Essentials Acampanado Negro", 750, 2, FF + "33/47/56/44/33475644_64483517_1000.jpg", [
    "Pants Essentials en negro con bajo acampanado.",
    "Textura de felpa y cintura con cordón.",
  ]),
  ESS_ROPA("playera", "negra", "Playera Essentials Logo Negra", 400, 7, FF + "33/13/55/06/33135506_63744235_1000.jpg", [
    "Playera Essentials en negro.",
    "Logo al frente y en la espalda, cuello redondo y manga corta.",
  ]),
  ESS_ROPA("playera", "negra-tonal", "Playera Essentials Logo Tonal Negra", 400, 5, FF + "19/39/20/39/19392039_43294310_1000.jpg", [
    "Playera Essentials en negro con logo tono sobre tono.",
    "Algodón en tejido jersey, cuello redondo y manga corta.",
  ]),
  ESS_ROPA("playera", "gris", "Playera Essentials Relaxed Gris", 400, 5, FF + "19/34/29/15/19342915_42613029_1000.jpg", [
    "Playera Essentials de corte relajado en gris jaspeado.",
    "Logo estampado al frente y en la espalda, algodón, manga corta.",
  ]),
  ESS_ROPA("playera", "gris-claro", "Playera Essentials Classic Gris Claro", 400, 2, FF + "32/24/59/64/32245964_62108060_1000.jpg", [
    "Playera Essentials en gris claro.",
    "Corte oversized, cuello redondo, manga corta y detalle de logo.",
  ]),
  // ——— Valley Dreams ———
  SHORT("denim", "Short Valley Dreams 1980s Jorts Denim", 1250, 2, KV + "valleydreams1980jorts.png?v=1778213252" + W, [
    "Jorts Valley Dreams 1980s en mezclilla azul deslavada.", JORTS,
  ]),
  SHORT("cafe", "Short Valley Dreams 1980s Jorts Café", 1250, 2, KV + "valleyjortbrown.png?v=1775622760" + W, [
    "Jorts Valley Dreams 1980s en mezclilla café deslavada.", JORTS,
  ]),
  SHORT("negro", "Short Valley Dreams 1980s Jorts Negro", 1250, 2, FF + "34/48/39/53/34483953_84535322_1000.jpg", [
    "Jorts Valley Dreams 1980s en mezclilla negra deslavada.", JORTS,
  ]),
  HOODIE("sea-cluster-negro", "Hoodie Vale Forever Sea Cluster Zip Negro", 1050, 5, "https://valleyclothingwebsite.com/images/e0f27d05460f-1200.webp", [
    "Hoodie Vale Forever Sea Cluster (Pluto Clustered) con cierre completo en negro.",
    "Aplicaciones de cristales, escudo bordado al pecho y Valley Dreams en letras rojas en la espalda.",
  ]),
  HOODIE("pluto-azul", "Hoodie Vale Forever Pluto Cluster Zip Azul Claro", 1050, 3, "https://cdn.shopify.com/s/files/1/0760/4070/0184/files/ValeForeverSeaClusterZipUp_LightBlue.png?v=1784328731" + W, [
    "Hoodie Vale Forever con cierre metálico completo en azul claro, 100% algodón de alto gramaje con acabado vintage.",
    "Cristales tipo cluster en cuerpo, mangas y capucha, escudo bordado, bolsillos frontales y corte relajado.",
  ]),
  HOODIE("rosa", "Hoodie Valley Dreams Zip Rosa", 1050, 2, "https://img.joomcdn.net/c5c432f36c5e529ec54f04e6d3b566beb8631fdb_1024_1024.jpeg", [
    "Hoodie Valley Dreams con cierre en rosa, con gráfico estampado al frente y espalda lisa.",
    "100% algodón, capucha y manga larga. Unisex.",
  ]),
  HOODIE("watchdog", "Hoodie Vale Forever Watchdog Negro Vintage", 1050, 1, "https://cdn.shopify.com/s/files/1/1050/9588/9235/files/Vale_Forever_Watchdog_Hoodie_Vintage_Black.jpg?v=1790444796" + W, [
    "Hoodie Vale Forever Watchdog en negro vintage, con acabado ligeramente deslavado.",
    "Gráfico Watchdog y Valley Sport Dept al frente, letras en las mangas y corte cómodo.",
  ]),
  HOODIE("big-dog", "Hoodie Vale Forever Big Dog Negro", 1050, 2, "https://cdn.shopify.com/s/files/1/0505/1088/9140/files/eqkzpkgahgynwwabeb9y.png?v=1796157497" + W, [
    "Hoodie Vale Forever Big Dog en negro deslavado.",
    "Gráfico Big Dog con cadenas y Valley Sport Dept al frente y en las mangas, tela suave y corte relajado.",
  ]),
  HOODIE("sunny", "Hoodie Vale Forever Sunny Zip Negro", 1050, 2, "https://cdn.shopify.com/s/files/1/0605/5323/2641/files/vale-forever-sunny-zip-up-hoodie-black-resellzone-1.jpg?v=1789636459" + W, [
    "Hoodie Vale Forever Sunny con cierre completo en negro deslavado.",
    "Parches Valley Dreams en rojo, sol y luna bordados al frente, costuras en contraste y detalles en las mangas.",
  ]),
  HOODIE("religion", "Hoodie Vale Forever Religion Zip Negro", 1050, 1, "https://images.stockx.com/images/Vale-Forever-Religion-Zip-Up-Hoodie-Black.jpg?fit=fill&bg=FFFFFF&w=1000", [
    "Hoodie Vale Forever Religion con cierre completo en negro deslavado.",
    "Aplicación Valley Forever con orillas deshiladas, estampado Property of Valley Dreams, número 14 en la manga y costuras en zigzag.",
  ]),
  // ——— Valley Dreams · playeras ———
  TEE("dragon", "Playera Vale Forever Enter The Dragon Negra", 750, 1, "https://cdn.shopify.com/s/files/1/0523/7935/3238/files/Untitleddesign_8.jpg?v=1758654570&width=1000", [
    "Playera Vale Forever Enter The Dragon en negro deslavado.",
    "Dragón en gran tamaño alrededor de las letras Valley Dreams, con detalles de pedrería. Algodón de peso pesado.",
  ]),
  TEE("alien", "Playera Valley Dreams Alien Blanca", 750, 5, "https://http2.mlstatic.com/D_NQ_NP_2X_624143-MLM104841291271_012026-F-valley-t-shirt-men-green-alien-wash-material-cotton-tee.webp", [
    "Playera Valley Dreams en blanco con lavado amarillento y un alien verde estampado al frente.",
    "Algodón, cuello redondo, manga corta y corte suelto.",
  ]),
  TEE("stanley", "Playera Vale Forever Stanley Verde", 750, 1, FF + "36/36/08/67/36360867_95625689_1000.jpg", [
    "Playera Vale Forever Stanley en verde.",
    "Logo estampado al frente, cuello redondo, manga corta y bajo recto.",
  ]),
  TEE("graffiti", "Playera Vale Forever Bling Graffiti Gris", 750, 2, FF + "33/55/89/92/33558992_76219395_1000.jpg", [
    "Playera Vale Forever Bling Graffiti en gris oscuro deslavado.",
    "Gráfico Valley Fest al frente, cuello redondo y manga corta.",
  ]),
  TEE("fallen", "Playera Vale Forever Fallen Bling Blanca", 750, 2, "https://image.goat.com/transform/v1/attachments/product_template_additional_pictures/images/111/063/599/original/1636679_01.jpg.jpeg?width=1000", [
    "Playera Vale Forever Fallen Bling en blanco.",
    "Gráfico Valley Dreams al frente con detalles de pedrería y espalda lisa.",
  ]),
  TEE("coaster", "Playera Valley Dreams Ghost Roller Coaster Negra", 750, 2, "https://valleydreams.com.co/wp-content/uploads/2026/11/Gemini_Generated_Image_dbluqldbluqldblu.jpg", [
    "Playera Valley Dreams Ghost Roller Coaster en negro.",
    "Esqueletos en una montaña rusa en llamas al frente y espalda lisa.",
  ]),
  TEE("xhale", "Playera Vale Forever Xhale Bling Negra", 750, 2, "https://images.stockx.com/images/Vale-Forever-Xhale-Bling-Tee-Black.jpg?fit=fill&bg=FFFFFF&w=1000", [
    "Playera Vale Forever Xhale Bling en negro deslavado.",
    "Gráfico Valley Dreams al frente con detalles brillantes y espalda lisa.",
  ]),
  TEE("polo", "Playera Polo Valley Dreams Racing Azul", 750, 2, "https://valleydreams.com.co/wp-content/uploads/2026/12/Valley-Dreams-Racing-Polo-Shirt-1.png", [
    "Playera tipo polo Valley Dreams Racing con franjas horizontales azules y negras y cuello blanco.",
    "Parches de estrellas y cuadros de carreras, letras Dreams al frente y manga corta.",
  ]),
  TEE("peace", "Playera Vale Forever World Peace Blanca", 750, 2, FF + "40/29/56/23/40295623_102324638_1000.jpg", [
    "Playera Vale Forever World Peace en blanco.",
    "Gráfico al frente y logo en la espalda, 100% algodón, cuello redondo y manga corta.",
  ]),
  TEE("beige", "Playera Vale Forever Valley Dreams Beige", 750, 7, "https://valleclothing.net/images/b4a2f6366c0b-1200.webp", [
    "Playera Vale Forever Valley Dreams en beige.",
    "Ilustración Valley Dreams a color al frente y cartel de gira en la espalda.",
  ]),
  TEE("saturday", "Playera Manga Larga Vale Forever Saturday Blanca", 750, 2, "https://image.goat.com/transform/v1/attachments/product_template_additional_pictures/images/108/061/545/original/1574803_01.jpg.jpeg?width=1000", [
    "Playera de manga larga Vale Forever Saturday en blanco.",
    "Gráfico de caricatura y letras Valley Dreams al frente, con estampados en las mangas.",
  ]),
  // ——— Polo Ralph Lauren ———
  POLO("gris", "Hoodie Polo Ralph Lauren Zip Gris", 1899, ML + "870031-MLM120689428006" + ML_FIN,
    "Hoodie Polo Ralph Lauren con cierre completo en gris jaspeado claro, con el jugador de polo bordado en azul marino al pecho."),
  POLO("negro", "Hoodie Polo Ralph Lauren Zip Negro", 1899, ML + "765883-MLM120689339176" + ML_FIN,
    "Hoodie Polo Ralph Lauren con cierre completo en negro, con el jugador de polo bordado en rojo al pecho."),
  {
    ...POLO("azul", "Hoodie Polo Ralph Lauren Zip Azul Marino", 1899, FF + "18/96/55/48/18965548_41310663_1000.jpg",
      "Hoodie Polo Ralph Lauren con cierre completo en azul marino, con el jugador de polo bordado en rojo al pecho."),
    images: LOCAL("polo-hoodie-zip-azul", 5),
  },
  // ——— Van Cleef · joyería (fotos originales, sin recorte de fondo) ———
  {
    id: "vc-collar-oro-negro",
    name: "Collar Tipo Van Cleef Oro y Negro",
    brand: "van-cleef", category: "joyeria", price: 1500, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-oro-negro", 2),
  },
  {
    id: "vc-collar-azul",
    name: "Collar Tipo Van Cleef Azul",
    brand: "van-cleef", category: "joyeria", price: 1500, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-azul", 1),
  },
  {
    id: "vc-collar-blanco",
    name: "Collar Tipo Van Cleef Blanco",
    brand: "van-cleef", category: "joyeria", price: 1500, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-blanco", 2),
  },
  {
    id: "vc-collar-blanco-negro",
    name: "Collar Tipo Van Cleef Blanco y Negro",
    brand: "van-cleef", category: "joyeria", price: 1500, sizes: ["Única"], raw: true, desc: VC_DESC_COLLAR,
    images: LOCAL("vc-collar-blanco-negro", 1),
  },
  {
    id: "vc-pulso-gris",
    name: "Pulso Tipo Van Cleef Gris",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-gris", 1),
  },
  {
    id: "vc-pulso-negro-blanco",
    name: "Pulso Tipo Van Cleef Negro y Blanco",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-negro-blanco", 1),
  },
  {
    id: "vc-pulso-negro",
    name: "Pulso Tipo Van Cleef Negro",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-negro", 1),
  },
  {
    id: "vc-pulso-oro-azul",
    name: "Pulso Tipo Van Cleef Oro y Azul",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-azul", 1),
  },
  {
    id: "vc-pulso-oro-negro",
    name: "Pulso Tipo Van Cleef Oro y Negro",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-negro", 1),
  },
  {
    id: "vc-pulso-oro-verde",
    name: "Pulso Tipo Van Cleef Oro y Verde",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-oro-verde", 1),
  },
  {
    id: "vc-pulso-plata",
    name: "Pulso Tipo Van Cleef Plata",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-plata", 1),
  },
  {
    id: "vc-pulso-purpura",
    name: "Pulso TipoVan Cleef Púrpura",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-purpura", 1),
  },
  {
    id: "vc-pulso-verde",
    name: "Pulso Tipo Van Cleef Verde",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("vc-pulso-verde", 1),
  },
    {
    id: "vc-pulso-oro",
    name: "Pulso Tipo Van Cleef Oro",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-oro", 1),
  },
  {
    id: "vc-pulso-rosa",
    name: "Pulso Tipo Van Cleef Rosa",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-rosa", 1),
  },
  {
    id: "vc-pulso-cornalina",
    name: "Pulso Tipo Van Cleef Cornalina",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-cornalina", 1),
  },
  {
    id: "vc-pulso-blanco",
    name: "Pulso Tipo Van Cleef Blanco",
    brand: "van-cleef", category: "joyeria", price: 800, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-blanco", 1),
  },
];

/* Marcas ocultas: no salen en la tienda (productos, recuadro, carrusel). Sus datos y fotos
   siguen arriba; para volver a mostrarlas, quítalas de la lista. Las categorías que se
   quedan sin productos también se ocultan. */
const OCULTAS = ["denim-tears"];
window.PRODUCTS = window.PRODUCTS.filter((p) => !OCULTAS.includes(p.brand));
window.BRANDS = window.BRANDS.filter((b) => !OCULTAS.includes(b.slug));
window.CATEGORIES = window.CATEGORIES.filter((c) => window.PRODUCTS.some((p) => p.category === c.slug));
