/* FORMEK products — the one place to add, edit or remove products.

   HOW TO ADD A PRODUCT
   1. Put its photos in assets/products/ (WebP or JPG, square or 4:5 looks best).
   2. Copy the example below into the list, between the [ ], and fill it in.
   3. Separate products with a comma. The newest product goes LAST
      (the 3 newest also show at the start of the home-page slider).

   {
     id: "xmas-tree",                         // short unique name, lowercase, no spaces (used in the link)
     name: "Christmas Tree",                  // product name in English
     name_ar: "شجرة الكريسماس",               // optional: name in Arabic
     price: 250,                              // price in EGP, number only
     size: "12 cm",                           // optional
     category: "Desk & Home",                 // one of: Figures, Desk & Home, Gifts, Keychains
     images: ["assets/products/xmas-tree-1.webp", "assets/products/xmas-tree-2.webp"],
     description: "Short description in English.",
     description_ar: "وصف قصير بالعربي.",     // optional
     badge: "CHRISTMAS DROP",                 // optional small label on the card
     soldOut: false                           // optional: true shows "Sold out"
   }
*/
window.FORMEK_PRODUCTS = [

];
