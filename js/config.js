/* FORMEK site settings.
   Products live in js/products.js. */
window.FORMEK = {
  whatsapp: "201001106774",
  whatsappDisplay: "0100 110 6774",
  instagram: "formek.3d",
  /* TikTok: put the full link here when the account is ready, e.g. "https://www.tiktok.com/@formek.3d".
     While it is empty the footer shows "TikTok · coming soon". */
  tiktok: "",
  /* Home slider: false = ads only, true = the 3 newest products first, then the ads. */
  productsInSlider: false,
  /* SALE on every product. It ends by itself at `ends` (Cairo time, +02:00 in winter).
     Prices in js/products.js stay the ORIGINAL prices. To stop a sale early, set percent to 0. */
  sale: { percent: 20, ends: "2026-12-28T00:00:00+02:00",
          until_en: "Sunday 27 December, midnight", until_ar: "الأحد 27 ديسمبر، 12 بالليل" },
  maxQty: 15,
  categories: ["Figures", "Desk & Home", "Gifts", "Keychains"],
  orderEndpoint: "",          /* Apps Script URL — added in the online phase */

  /* Custom gifts page: one entry per gift design the customer can pick.
     price: ORIGINAL price in EGP (the sale above applies to gifts too).
     maxLetters: the customer writes a name (up to this many letters) and adds it to the cart.
     categories: the shop filters it appears under.
     Without price + maxLetters the button opens WhatsApp instead. */
  gifts: [
    { id: "name-keychain", name: "Name Keychain", name_ar: "مادلية باسمك",
      desc: "Your name, 3D printed in red and white with a Santa hat. Metal ring and chain included.",
      desc_ar: "اسمك مطبوع 3D بالأحمر والأبيض، وعليه طاقية سانتا. ومعاها حلقة وسلسلة معدن.",
      price: 100, maxLetters: 12, categories: ["Gifts", "Keychains"], photo: "assets/gifts/name-keychain.webp" }
  ],

  /* FAQ on the print service page. Empty = the whole section stays hidden (questions are answered on WhatsApp).
     To bring it back, add entries like:
     { q_en: "Question?", q_ar: "السؤال؟", a_en: "Answer.", a_ar: "الإجابة." } */
  faq: []
};
