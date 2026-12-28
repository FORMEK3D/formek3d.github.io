/* FORMEK site settings.
   Products and gifts live in js/products.js; edit them from admin.html. */
window.FORMEK = {
  whatsapp: "201001106774",
  whatsappDisplay: "0100 110 6774",
  instagram: "formek.3d",
  /* TikTok: put the full link here when the account is ready, e.g. "https://www.tiktok.com/@formek.3d".
     While it is empty the footer shows "TikTok · coming soon". */
  tiktok: "",
  /* Home slider: false = ads only, true = the 3 newest products first, then the ads. */
  productsInSlider: false,
  /* Offers are in js/products.js too (edit them from admin.html). */
  offers: [],
  maxQty: 15,
  categories: ["Figures", "Desk & Home", "Gifts", "Keychains"],
  orderEndpoint: "",          /* Apps Script URL — added in the online phase */

  /* Custom gifts are in js/products.js too (edit both from admin.html). */
  gifts: [],

  /* FAQ on the print service page. Empty = the whole section stays hidden (questions are answered on WhatsApp).
     To bring it back, add entries like:
     { q_en: "Question?", q_ar: "السؤال؟", a_en: "Answer.", a_ar: "الإجابة." } */
  faq: []
};
