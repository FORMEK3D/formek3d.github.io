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
     { id: "name-keychain", name: "Name keychain", name_ar: "ميدالية باسمك", desc: "Any name, any colour", desc_ar: "أي اسم، أي لون", photo: "assets/gifts/name-keychain.webp" } */
  gifts: [],

  /* FAQ on the print service page. Empty = the whole section stays hidden (questions are answered on WhatsApp).
     To bring it back, add entries like:
     { q_en: "Question?", q_ar: "السؤال؟", a_en: "Answer.", a_ar: "الإجابة." } */
  faq: []
};
