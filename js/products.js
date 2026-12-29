/* FORMEK products and custom gifts.
   Edit them from the owner page: admin.html (it rewrites the part between the two DATA marks).
   products: normal pieces. The newest goes last.
   gifts:    pieces the customer writes a name on (price + maxLetters).
   price is always the ORIGINAL price; offers take their percent off it while they run.
   offers:   percent off every piece (items: "all") or the listed ids, from starts to ends. The biggest one wins.
   soldOut: true shows "Sold out". hidden: true takes it off the site but keeps it here. */
window.FORMEK_DATA = /*DATA-START*/{
  "products": [
    {
      "id": "snow-woman",
      "name_en": "Snow Woman",
      "name_ar": "Snow Woman",
      "price": 100,
      "size": "6 cm",
      "category": "Keychains",
      "badge": "CHRISTMAS DROP",
      "images": [
        "assets/products/snow-woman-1.webp"
      ],
      "cutout": "assets/products/snow-woman-cutout.webp",
      "description_en": "A 3D-printed snow woman keychain with a pink Santa hat and a red scarf. 6 cm tall, with a metal ring and chain.",
      "description_ar": "ميدالية Snow Woman مطبوعة 3D، بطاقية كريسمس بمبي وسكارف أحمر. طولها 6 سم، ومعاها حلقة وسلسلة معدن."
    },
    {
      "id": "baskota",
      "name_en": "Baskota",
      "name_ar": "Baskota",
      "price": 100,
      "size": "6 cm",
      "category": "Keychains",
      "badge": "CHRISTMAS DROP",
      "images": [
        "assets/products/baskota-1.webp"
      ],
      "cutout": "assets/products/baskota-cutout.webp",
      "description_en": "A 3D-printed gingerbread keychain with a Santa hat and a red bow tie. 6 cm tall, with a metal ring and chain.",
      "description_ar": "ميدالية Baskota مطبوعة 3D على شكل بسكوتة الكريسمس، بطاقية وبابيون أحمر. طولها 6 سم، ومعاها حلقة وسلسلة معدن."
    },
    {
      "id": "boo",
      "name_en": "BOO",
      "name_ar": "BOO",
      "price": 100,
      "category": "Keychains",
      "badge": "Monster family",
      "images": [
        "assets/products/boo-my8n2nyc-1.jpg"
      ],
      "hidden": true
    },
    {
      "id": "shalabe",
      "name_en": "SHALABE",
      "name_ar": "SHALABE",
      "price": 100,
      "category": "Keychains",
      "badge": "Monster family",
      "images": [
        "assets/products/shalabe-my8n5k5b-1.jpg"
      ],
      "hidden": true
    },
    {
      "id": "oa4oa4ne",
      "name_en": "OA4OA4NE",
      "name_ar": "OA4OA4NE",
      "price": 100,
      "category": "Keychains",
      "badge": "Monster family",
      "images": [
        "assets/products/oa4oa4ne-my8n796v-1.jpg"
      ],
      "hidden": true
    }
  ],
  "gifts": [
    {
      "id": "name-keychain",
      "name": "Name Keychain",
      "name_ar": "مادلية باسمك",
      "desc": "Your name, 3D printed in red and white with a Santa hat. Metal ring and chain included.",
      "desc_ar": "اسمك مطبوع 3D بالأحمر والأبيض، وعليه طاقية سانتا. ومعاها حلقة وسلسلة معدن.",
      "price": 100,
      "maxLetters": 12,
      "categories": [
        "Gifts",
        "Keychains"
      ],
      "photo": "assets/gifts/name-keychain.webp"
    }
  ],
  "offers": []
}/*DATA-END*/;

window.FORMEK_PRODUCTS = window.FORMEK_DATA.products.filter(p => p && !p.hidden);
window.FORMEK.offers = (window.FORMEK_DATA.offers || []).filter(o => o && o.percent > 0 && o.percent < 100);
window.FORMEK.gifts = window.FORMEK_DATA.gifts.filter(g => g && !g.hidden);
