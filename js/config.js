/* FORMEK site settings.
   Products stay empty until they come from the Google Sheet (online phase).
   Each product: {id, name, category, size, material, price, status, readyIn, description, photos:[...], featured}
   status: "Ready to order" | "Made to order" | "Sold out" */
window.FORMEK = {
  whatsapp: "201001106774",
  whatsappDisplay: "0100 110 6774",
  instagram: "formek.3d",
  pickup: "Pickup around Sheraton, Cairo",
  maxQty: 15,
  categories: ["Figures", "Desk & Home", "Gifts", "Keychains"],
  orderEndpoint: "",          /* Apps Script URL — added in the online phase */
  /* Custom gifts page: one entry per gift design the customer can pick.
     { id: "name-keychain", name: "Name keychain", desc: "Any name, any colour", photo: "assets/gifts/name-keychain.webp" } */
  gifts: [],
  products: []
};
