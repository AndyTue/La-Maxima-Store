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

/* image: foto de un producto en venta (chamarras: tres fotos del catálogo en fila). pos: parte de la foto que se conserva al recortar. */
window.CATEGORIES = [
  { slug: "playeras", name: "Playeras", image: "assets/products/nude-project-peach-blanca-3.webp", pos: "50% 82%" },
  { slug: "hoodies",  name: "Hoodies",  image: "assets/products/essentials-hoodie-light-oatmeal-5.webp", pos: "50% 40%" },
  { slug: "pants",    name: "Pants",    image: "assets/products/denim-tears-wreath-pants-negro-4.webp", pos: "50% 30%" },
  { slug: "joyeria",  name: "Joyería y accesorios", short: "Joyería", image: "assets/products/vc-pulso-oro-verde-1.webp", pos: "25% 48%" },
  { slug: "chamarras", name: "Chamarras", image: "assets/img/cat-chamarras-fila.webp", pos: "50% 50%" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];
const B = "https://basains.com/cdn/shop/files/";
const W = "&width=1000";
const C = "https://cdn.shopify.com/s/files/1/0680/1634/1289/files/";
/* Fotos de producto con su fondo ("raw"; "light" si es claro) en assets/products/<id>-<n>.webp.
   "photo" es la foto original en línea: se manda en el pedido por WhatsApp. */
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
  brand: "denim-tears", category: "pants", price: 1799, sizes: SIZES, raw: true,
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
const BAS = "https://cdn.shopify.com/s/files/1/0818/2461/2661/files/";
const FF = "https://cdn-images.farfetch-contents.com/";
const PULLOVER = "Algodón de peso pesado tipo French terry, capucha doble, hombros caídos, bolsa canguro y puños y bajo acanalados. Corte oversize y unisex.";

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
  // ——— Alo Accolade cuello redondo (afewvibe.com) ———
  {
    id: "alo-accolade-crew-california-blue",
    name: "Sudadera Alo Accolade Azul California",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    desc: [
      "Sudadera Alo Accolade de cuello redondo en azul California, con el logo Alo en acabado metálico sobre el pecho.",
      "French terry de peso medio con interior suave, hombros caídos y puños y bajo acanalados. Tallas XS, S, M, L y XL.",
    ],
    photo: AFV + "alo-accolade-crew-neck-pullover-california-blue-3729385.png?v=1795882506",
    images: LOCAL("alo-accolade-crew-california-blue", 2),
  },
  {
    id: "alo-accolade-crew-vintage-pink",
    name: "Sudadera Alo Accolade Rosa Vintage",
    brand: "alo", category: "hoodies", price: 999, sizes: SIZES, raw: true, light: true,
    desc: [
      "Sudadera Alo Accolade de cuello redondo en rosa vintage, un tono suave con el logo Alo cromado sobre el pecho.",
      "French terry de corte relajado, hombros caídos y orillas acanaladas. Tallas XS, S, M, L y XL.",
    ],
    photo: AFV + "alo-accolade-crew-neck-pullover-vintage-pink-4279917.png?v=1783856409",
    images: LOCAL("alo-accolade-crew-vintage-pink", 4),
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
  ESSENTIALS("negro", "Hoodie Essentials SS24 Negro", 780, 3, FF + "27/35/86/22/27358622_98238796_1000.jpg", [
    "Hoodie Fear of God Essentials en negro, con el logo en blanco al pecho y en grande en la espalda.",
    "100% algodón, capucha clásica, hombros caídos y manga larga.",
  ]),
  ESSENTIALS("zip-negro", "Hoodie Essentials SS25 Zip Negro", 780, 4, FF + "39/15/31/66/39153166_97333054_1000.jpg", [
    "Hoodie Fear of God Essentials con cierre completo en negro, liso al frente y con el logo estampado en la espalda.",
    "80% algodón y 20% poliéster, capucha clásica, dos bolsas al frente y puños y bajo acanalados.",
  ]),
  ESSENTIALS("zip-homestead", "Hoodie Essentials SS25 Zip Homestead Heather", 780, 2, "https://cdn.shopify.com/s/files/1/1003/3354/files/192AS262072F_CLASSIC_FIT_FLEECE_ZIP_UP_HOODIE-HOMESTEAD_HEATHER_1_cd3fa6c0-d0da-4f0d-9968-90422fccfa56.jpg?v=1776264814" + W, [
    "Hoodie Fear of God Essentials SS26 con cierre completo en Homestead Heather, un café jaspeado, con el logo suave al tacto en la espalda.",
    "Fleece grueso de 380 g/m², capucha de doble capa, bolsas laterales, puños y bajo acanalados y etiqueta de goma en capucha y manga.",
  ]),
  ESSENTIALS("zip-heather-stone", "Hoodie Essentials SS25 Zip Heather Stone", 780, 2, "https://images.stockx.com/images/Fear-of-God-Essentials-Womens-Classic-Fleece-Zip-Up-Hoodie-FW25-Heather-Stone-2.jpg?fit=fill&bg=FFFFFF&w=1000", [
    "Hoodie Fear of God Essentials FW25 de mujer con cierre completo en Heather Stone, un beige claro jaspeado, con el logo tono sobre tono en la espalda.",
    "Fleece con capucha, bolsas al frente, puños y bajo acanalados y etiqueta Essentials en la manga.",
  ]),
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
    {
    id: "vc-pulso-oro",
    name: "Pulso Van Cleef Oro",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-oro", 1),
  },
  {
    id: "vc-pulso-rosa",
    name: "Pulso Van Cleef Rosa",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-rosa", 1),
  },
  {
    id: "vc-pulso-cornalina",
    name: "Pulso Van Cleef Cornalina",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-cornalina", 1),
  },
  {
    id: "vc-pulso-blanco",
    name: "Pulso Van Cleef Blanco",
    brand: "van-cleef", category: "joyeria", price: 850, sizes: ["Única"], raw: true, desc: VC_DESC_PULSO,
    images: LOCAL("pulsera-blanco", 1),
  },
];
