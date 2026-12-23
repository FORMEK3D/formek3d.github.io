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
  maxQty: 15,
  categories: ["Figures", "Desk & Home", "Gifts", "Keychains"],
  orderEndpoint: "",          /* Apps Script URL — added in the online phase */

  /* Custom gifts page: one entry per gift design the customer can pick.
     { id: "name-keychain", name: "Name keychain", name_ar: "ميدالية باسمك", desc: "Any name, any colour", desc_ar: "أي اسم، أي لون", photo: "assets/gifts/name-keychain.webp" } */
  gifts: [],

  /* ===================== EDIT FAQ ANSWERS HERE =====================
     Print service page questions and answers, English (_en) and Arabic (_ar).
     Replace each "[Answer coming soon]" / "[الإجابة قريباً]" with the real answer.
     Placeholders (text starting with "[") show with an orange dashed mark until you change them. */
  faq: [
    { q_en: "What materials do you use?", q_ar: "بتستخدموا خامات إيه؟",  a_en: "[Answer coming soon]", a_ar: "[الإجابة قريباً]" },
    { q_en: "What sizes can you print?",  q_ar: "بتطبعوا مقاسات قد إيه؟", a_en: "[Answer coming soon]", a_ar: "[الإجابة قريباً]" },
    { q_en: "How much does it cost?",     q_ar: "التكلفة كام؟",           a_en: "[Answer coming soon]", a_ar: "[الإجابة قريباً]" },
    { q_en: "How long does it take?",     q_ar: "بياخد وقت قد إيه؟",      a_en: "[Answer coming soon]", a_ar: "[الإجابة قريباً]" },
    { q_en: "What files do you accept?",  q_ar: "بتقبلوا ملفات إيه؟",     a_en: "[Answer coming soon]", a_ar: "[الإجابة قريباً]" }
  ]
  /* =================== END OF FAQ ANSWERS =================== */
};
