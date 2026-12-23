/* FORMEK products — the one place to add, edit or remove products.

   HOW TO ADD A PRODUCT
   1. Put its photos in assets/products/ (WebP or JPG, square or 4:5 looks best).
   2. Copy the example below into the list under "ADD PRODUCTS HERE" and fill it in.
   3. Separate products with a comma. The newest product goes LAST
      (to also show the 3 newest in the home-page slider, set productsInSlider to true in js/config.js).
   While the list is empty, the shop shows the "printers are warming up" message.

   {
     id: "xmas-tree",                            // short unique name, lowercase, no spaces (used in the link)
     name_en: "Christmas Tree",                  // name in English
     name_ar: "شجرة الكريسماس",                  // name in Arabic
     price: 250,                                 // price in EGP, number only
     size: "12 cm",
     category: "Desk & Home",                    // one of: Figures, Desk & Home, Gifts, Keychains
     badge: "CHRISTMAS DROP",                    // optional small label on the card
     images: ["assets/products/xmas-tree-1.webp", "assets/products/xmas-tree-2.webp"],
     cutout: "assets/products/xmas-tree-cutout.webp", // optional: product alone, no background (home slider)
     description_en: "Short description in English.",
     description_ar: "وصف قصير بالعربي.",
     soldOut: false                              // optional: true shows "Sold out"
   }
*/
window.FORMEK_PRODUCTS = [

  /* ===================== ADD PRODUCTS HERE ===================== */
  {
    id: "snow-woman",
    name_en: "Snow Woman", name_ar: "Snow Woman",
    price: 100, size: "6 cm", category: "Keychains", badge: "CHRISTMAS DROP",
    images: ["assets/products/snow-woman-1.webp"],
    cutout: "assets/products/snow-woman-cutout.webp",
    description_en: "A 3D-printed snow woman keychain with a pink Santa hat and a red scarf. 6 cm tall, with a metal ring and chain.",
    description_ar: "ميدالية Snow Woman مطبوعة 3D، بطاقية كريسمس بمبي وسكارف أحمر. طولها 6 سم، ومعاها حلقة وسلسلة معدن."
  },
  {
    id: "baskota",
    name_en: "Baskota", name_ar: "Baskota",
    price: 100, size: "6 cm", category: "Keychains", badge: "CHRISTMAS DROP",
    images: ["assets/products/baskota-1.webp"],
    cutout: "assets/products/baskota-cutout.webp",
    description_en: "A 3D-printed gingerbread keychain with a Santa hat and a red bow tie. 6 cm tall, with a metal ring and chain.",
    description_ar: "ميدالية Baskota مطبوعة 3D على شكل بسكوتة الكريسمس، بطاقية وبابيون أحمر. طولها 6 سم، ومعاها حلقة وسلسلة معدن."
  }

];

/* REVIEW MODE: while this is false, products show only to the owner (link with ?preview=1).
   Set it to true to show them to everyone. */
window.FORMEK_PRODUCTS_LIVE = false;
try { if (!window.FORMEK_PRODUCTS_LIVE && sessionStorage.getItem('formek-preview') !== '1') window.FORMEK_PRODUCTS = []; }
catch { if (!window.FORMEK_PRODUCTS_LIVE) window.FORMEK_PRODUCTS = []; }
