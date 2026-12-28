/* FORMEK language switch (EN / عربي).
   Every piece of text the site shows lives here in both languages.
   HTML elements use data-t="key" (inner text), data-t-alt, data-t-aria and data-t-wa (WhatsApp message).
   Character names (Blobby, Mau, Otto), their catchphrases and "Form your idea." stay in English. */
{
const KEY = 'formek-lang-v1';
let lang = 'en';
try { lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch {}
const root = document.documentElement;
root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
const en = s => `<span lang="en" dir="ltr">${s}</span>`;

const D = {
  /* header + footer */
  nav_shop: ['Shop', 'المتجر'],
  nav_print: ['Print service', 'خدمة الطباعة'],
  nav_gifts: ['Gifts', 'الهدايا'],
  nav_how: ['How to order', 'إزاي تطلب'],
  cart: ['Cart', 'السلة'],
  open_menu: ['Open menu', 'افتح القائمة'],
  open_cart: ['Open cart', 'افتح السلة'],
  home_label: ['FORMEK home', 'الصفحة الرئيسية لـ FORMEK'],
  lang_btn: ['عربي', 'EN'],
  lang_aria: ['Switch to Arabic', 'Switch to English'],
  f_shop: ['Shop', 'المتجر'],
  f_all: ['All products', 'كل المنتجات'],
  f_services: ['Services', 'الخدمات'],
  f_gifts: ['Custom gifts', 'هدايا مخصوصة'],
  f_contact: ['Contact', 'تواصل معانا'],
  f_wa: ['WhatsApp', 'واتساب'],
  f_ig: ['Instagram', 'إنستجرام'],
  f_tt: ['TikTok', 'تيك توك'],
  f_soon: ['coming soon', 'قريبًا'],
  f_pickup: ['Pickup: Sheraton, Cairo', 'الاستلام: شيراتون، القاهرة'],
  f_studio: ['3D printing studio · Cairo', 'ستوديو طباعة 3D · القاهرة'],
  crew_bye_alt: ['Blobby, Otto and Mau waving goodbye', 'Blobby وOtto وMau بيقولوا باي'],
  pickup: ['Pickup around Sheraton, Cairo', 'الاستلام في منطقة شيراتون، القاهرة'],

  /* floating WhatsApp button */
  fab_bubble: ['Questions? Otto replies fast.', 'عندك سؤال؟ Otto بيرد بسرعة.'],
  fab_aria: ['Chat with FORMEK on WhatsApp', 'كلّم FORMEK على واتساب'],
  close: ['Close', 'اقفل'],
  close_bubble: ['Close message', 'اقفل الرسالة'],
  otto_phone_alt: ['Otto holding a phone', 'Otto ماسك موبايل'],

  /* cart */
  your_cart: ['Your cart', 'سلتك'],
  close_cart: ['Close cart', 'اقفل السلة'],
  noted: [`Noted. Added to your cart.`, 'اتسجّل. اتضافت للسلة.'],
  otto_noted_alt: ['Otto saying noted', 'Otto بيقول «اتسجّل.»'],
  cart_empty: ['Your cart is empty', 'سلتك فاضية'],
  cart_empty_p: ['Pick something from the shop.', 'اختار حاجة من المتجر.'],
  cart_empty_p0: ['New pieces are on the way. Follow us for the first drop.', 'فيه قطع جديدة جاية. تابعنا عشان أول دروب.'],
  go_shop: ['Go to the shop', 'روح للمتجر'],
  less: ['Less', 'أقل'], more: ['More', 'أكتر'],
  remove: ['Remove', 'شيل'],
  need_more: ['Need more?', 'عايز أكتر؟'],
  msg_us_wa: ['Message us on WhatsApp', 'كلمنا على واتساب'],
  total: ['Total', 'الإجمالي'],
  sale_h: ['{t}: {n}% OFF everything', '{t}: خصم {n}% على كل المنتجات'], sale_h_some: ['{t}: {n}% OFF selected pieces', '{t}: خصم {n}% على منتجات مختارة'],
  sale_until: ['Until {t}', 'لحد {t}'],
  sale_was: ['Original price', 'السعر الأصلي'], sale_now: ['Price now', 'السعر بعد الخصم'],
  wa_sale: ['Offer discount included', 'خصم العرض محسوب'],
  no_delivery: ['No delivery yet', 'مفيش توصيل لسه'],
  checkout: ['Checkout', 'إتمام الطلب'],
  almost: ['Almost done', 'خلاص قربنا'],
  almost_p: ["We'll open WhatsApp with your order ready to send.", 'هنفتحلك واتساب والطلب جاهز تبعته.'],
  your_name: ['Your name', 'اسمك'],
  wa_number: ['WhatsApp number', 'رقم الواتساب'],
  back_cart: ['← Back to cart', '→ رجوع للسلة'],
  confirm: ['Confirm & open WhatsApp', 'أكّد وافتح واتساب'],
  saving: ['Saving your order…', 'بنحفظ طلبك…'],
  err_name: ['Please write your name.', 'من فضلك اكتب اسمك.'],
  err_phone: ['Use an Egyptian mobile number like 01xxxxxxxxx.', 'اكتب رقم موبايل مصري زي 01xxxxxxxxx.'],
  order: ['Order', 'طلب'],
  order_ready: ['Order ready', 'الطلب جاهز'],
  order_ready_p: ['Tap below to send it on WhatsApp. We reply in minutes.', 'دوس تحت عشان تبعته على واتساب. بنرد في دقايق.'],
  open_wa: ['Open WhatsApp', 'افتح واتساب'],
  egp: ['EGP', 'ج.م'],

  /* name step */
  wam_t: ['Before we chat', 'قبل ما نتكلم'],
  wam_p: ["Tell us your name so we know who's messaging.", 'قولنا اسمك عشان نعرف مين بيكلمنا.'],
  wam_go: ['Continue to WhatsApp', 'كمّل على واتساب'],
  wam_or: ['Or message us on WhatsApp:', 'أو كلمنا على واتساب:'],
  blobby_hi_alt: ['Blobby waving hi', 'Blobby بيقول هاي'],

  /* WhatsApp messages */
  wa_hi: ['Hi FORMEK! 🧡', 'أهلاً FORMEK\u200F! 🧡'],
  wa_this_is: ['This is {name}.', 'أنا {name}\u200F.'],
  wa_custom: ["Hi FORMEK! 🧡 I'd like a custom print.\n\nWhat I have: (file / photo / idea)\nSize:\nColour:\nQuantity:\nNeeded by:", 'أهلاً FORMEK\u200F! 🧡 عايز أطبع حاجة مخصوصة.\n\nعندي: (ملف / صورة / فكرة)\nالمقاس:\nاللون:\nالكمية:\nمحتاجها إمتى:'],
  wa_custom_file: ["Hi FORMEK! 🧡 I'd like a custom print.\n\nWhat I have: (file / photo / idea)\nSize:\nColour:\nQuantity:\nNeeded by:\n\nI'll send the file or photo here.", 'أهلاً FORMEK\u200F! 🧡 عايز أطبع حاجة مخصوصة.\n\nعندي: (ملف / صورة / فكرة)\nالمقاس:\nاللون:\nالكمية:\nمحتاجها إمتى:\n\nهبعت الملف أو الصورة هنا.'],
  wa_question: ['Hi FORMEK! 🧡 I have a question about ordering.', 'أهلاً FORMEK\u200F! 🧡 عندي سؤال عن الطلب.'],
  wa_gift: ["Hi FORMEK! 🧡 I'd like a custom gift.", 'أهلاً FORMEK\u200F! 🧡 عايز هدية مخصوصة.'],
  wa_gift_design: ["Hi FORMEK! 🧡 I'd like this custom gift: {name}.\n\nI'll send the name / details here.", 'أهلاً FORMEK\u200F! 🧡 عايز الهدية دي: {name}\u200F.\n\nهبعت الاسم / التفاصيل هنا.'],
  wa_restock: ['Hi FORMEK! 🧡 Will {name} be restocked?', 'أهلاً FORMEK\u200F! 🧡 {name} هيرجع تاني؟'],
  wa_max: ["Hi FORMEK! 🧡 I'd like more than {n} of {name}.", 'أهلاً FORMEK\u200F! 🧡 عايز أكتر من {n} من {name}\u200F.'],
  wa_order: ["Hi FORMEK! 🧡 I'd like to place an order.", 'أهلاً FORMEK\u200F! 🧡 عايز أطلب أوردر.'],
  wa_name: ['Name', 'الاسم'], wa_phone: ['Phone', 'الموبايل'],
  wa_not_saved: ['Order not saved online', 'الطلب ما اتحفظش أونلاين'],

  /* home */
  hero_kicker: ['3D printing studio · Cairo', 'ستوديو طباعة 3D · القاهرة'],
  hero_lead: ['Original 3D-printed pieces and custom prints, designed, printed and handed to you in Cairo.', 'قطع أصلية مطبوعة 3D وطباعة حسب طلبك، بنصممها ونطبعها ونسلّمهالك في القاهرة.'],
  hero_shop: ['Shop the drop', 'شوف المنتجات'],
  hero_print: ['Print your design', 'اطبع تصميمك'],
  hero_pickup: ['Pickup around Sheraton', 'الاستلام في منطقة شيراتون'],
  hero_stamp: ['Printed in Cairo', 'مطبوع في القاهرة'],
  hero_bubble: ['Layer by layer!', 'طبقة ورا طبقة!'],
  crew_kicker: ['The FORMEK crew', 'فريق FORMEK'],
  crew_h: ['Meet the <span class="o">crew</span>', 'تعرّف على <span class="o">الفريق</span>'],
  blobby_role: ['The idea guy', 'صاحب الأفكار'],
  blobby_p: ['Too many ideas. Some of them are great.', 'أفكار كتير جدًا. شوية منها حلوة بجد.'],
  blobby_alt: ['Blobby, the idea guy, with a megaphone', 'Blobby صاحب الأفكار ماسك ميجافون'],
  mau_role: ['The critic', 'الناقدة'],
  mau_p: [`Every print passes her inspection. Her best review: '...acceptable.'`, 'كل قطعة لازم تعدّي من تفتيشها. أحسن ريفيو عندها: «مقبولة...»'],
  mau_alt: ['Mau, a navy cat with orange eyes, checking a print with a magnifying glass', 'Mau\u200F، قطة كحلي بعيون برتقاني، بتفحص قطعة مطبوعة بعدسة مكبرة'],
  otto_role: ['The tech guy', 'الراجل التقني'],
  otto_p: [`Runs the site and your orders. Says little. Gets it done. 'Noted.'`, 'بيدير الموقع وطلباتك. كلامه قليل وشغله بيخلص. «اتسجّل.»'],
  otto_alt: ['Otto, a grey owl with orange glasses and headphones, waving', 'Otto\u200F، بومة رمادي بنضارة برتقاني وسماعات، بيشاور'],
  crew_line: ['Blobby brings the idea. Mau approves it. Otto gets it ready for you.', 'Blobby بيجيب الفكرة. Mau بتوافق عليها. Otto بيجهّزلك طلبك.'],
  promo_aria: ['FORMEK offers', 'عروض FORMEK'],
  choose_slide: ['Choose slide', 'اختار الشريحة'],
  slide_n: ['Slide {n}', 'شريحة {n}'],
  slide_of: ['{n} of {t}', '{n} من {t}'],
  prev: ['Previous', 'السابق'], next: ['Next', 'التالي'],
  ad1_alt: ['FORMEK ad: Got an idea? We print it. Send us your 3D file, photo or idea.', 'إعلان FORMEK\u200F: عندك فكرة؟ إحنا نطبعها. ابعتلنا ملف 3D أو صورة أو فكرة.'],
  ad2_alt: ['FORMEK ad: Designed here. Printed here. Original 3D-printed pieces from Cairo.', 'إعلان FORMEK\u200F: اتصممت هنا واتطبعت هنا. قطع أصلية مطبوعة 3D من القاهرة.'],
  ad3_alt: ['FORMEK ad: A gift nobody else has. Custom 3D-printed gifts.', 'إعلان FORMEK\u200F: هدية محدش عنده زيها. هدايا مطبوعة 3D حسب طلبك.'],
  ad4_alt: ['FORMEK ad: Every print is cat approved. Mau checks every piece.', 'إعلان FORMEK\u200F: كل قطعة القطة موافقة عليها. Mau بتفحص كل قطعة.'],
  ad5_alt: ['FORMEK ad: Add to cart. Send on WhatsApp. Done.', 'إعلان FORMEK\u200F: أضف للسلة. ابعت على واتساب. خلصنا.'],
  ad_file: ['Send us your file', 'ابعتلنا ملفك'],
  ad_shop: ['Shop now', 'اتسوّق دلوقتي'],
  ad_gift: ['Design your gift', 'صمّم هديتك'],
  ad_start: ['Start shopping', 'ابدأ التسوق'],
  new_drop: ['New drop', 'دروب جديد'],
  how_h: ['How to order', 'إزاي تطلب'],
  how_1: ['Pick', 'اختار'], how_2: ['Order', 'اطلب'], how_3: ['Pick up', 'استلم'],
  how_1_alt: ['Blobby pointing at you', 'Blobby بيشاور عليك'],
  how_2_alt: ['Otto holding a phone to take your order', 'Otto ماسك الموبايل عشان ياخد طلبك'],
  how_3_alt: ['Otto handing over a box', 'Otto بيسلّم علبة'],
  msg_us: ['Message us', 'كلمنا'],

  /* shop + product */
  shop_kicker: ['Shop', 'المتجر'],
  shop_h: ['All <span class="o">products</span>', 'كل <span class="o">المنتجات</span>'],
  all: ['All', 'الكل'],
  filter_aria: ['Filter by category', 'فلتر حسب القسم'],
  pieces: ['{n} pieces', '{n} قطعة'], piece: ['1 piece', 'قطعة واحدة'],
  empty_t0: ['The printers are warming up.', 'الطابعات بتسخّن.'],
  empty_p0: ["The first drop is coming soon. Follow @formek.3d so you don't miss it.", 'أول دروب جاي قريب. تابع \u2066@formek.3d\u2069 عشان ما يفوتكش.'],
  empty_t1: ['Nothing here yet.', 'لسه مفيش حاجة هنا.'],
  empty_p1: ['New pieces in this category are on the way. Check the others meanwhile.', 'فيه قطع جديدة جاية في القسم ده. بص على الأقسام التانية لحد ما توصل.'],
  follow: ['Follow @formek.3d', 'تابع \u2066@formek.3d\u2069'],
  print_own: ['Print your own idea', 'اطبع فكرتك'],
  otto_typing_alt: ['Otto typing on a laptop', 'Otto بيكتب على اللابتوب'],
  add_cart: ['Add to cart', 'أضف للسلة'],
  sold_out: ['Sold out', 'خلصت'],
  ask_restock: ['Ask about restock', 'اسأل هترجع إمتى'],
  view: ['View {name}', 'شوف {name}'],
  size: ['Size', 'المقاس'], category: ['Category', 'القسم'],
  back: ['← Back', '→ رجوع'],
  back_shop: ['Back to the shop', 'رجوع للمتجر'],
  photo_n: ['Photo {n}', 'صورة {n}'],
  no_product: ["Otto couldn't find this product.", 'Otto ملقاش المنتج ده.'],
  no_product_p: ['It may have sold out or moved. Have a look at the shop.', 'ممكن يكون خلص أو اتنقل. بص على المتجر.'],
  otto_magnifier_alt: ['Otto searching with a magnifying glass', 'Otto بيدوّر بعدسة مكبرة'],
  cat_Figures: ['Figures', 'مجسمات'], 'cat_Desk & Home': ['Desk & Home', 'مكتب وبيت'],
  cat_Gifts: ['Gifts', 'هدايا'], cat_Keychains: ['Keychains', 'ميداليات'],

  /* print */
  print_kicker: ['Print service', 'خدمة الطباعة'],
  print_h: ['<span class="w">Got an idea?</span> We print it.', '<span class="w">عندك فكرة؟</span> إحنا نطبعها.'],
  how_works_btn: ['How it works', 'إزاي بتشتغل'],
  print_bubble: ['Send me the file!', 'ابعتلي الملف!'],
  steps_h: ['How it <span class="o">works</span>', 'إزاي <span class="o">بتشتغل</span>'],
  st1: ['Send it', 'ابعتها'],
  st1_p: ['Send us your file (STL, OBJ, 3MF) or just a photo/idea on WhatsApp.', 'ابعتلنا ملفك بصيغة STL أو OBJ أو 3MF\u200F، أو حتى صورة أو فكرة على واتساب.'],
  st1_alt: ['Otto holding up a website on a screen', 'Otto ماسك شاشة عليها موقع'],
  st2: ['We check & print', 'بنراجع ونطبع'],
  st2_p: ['Mau checks the file and the quality before and after printing.', 'Mau بتراجع الملف والجودة قبل الطباعة وبعدها.'],
  st2_alt: ['Mau checking a print with a magnifying glass', 'Mau بتفحص قطعة بعدسة مكبرة'],
  st3: ['Pick it up', 'استلمها'],
  st3_p: ['Pick it up around Sheraton, Cairo.', 'استلمها من منطقة شيراتون، القاهرة.'],
  faq_h: ['Questions?', 'أسئلة؟'],
  faq_todo: ['Answer coming soon. Ask us on WhatsApp meanwhile.', 'الإجابة جاية قريب. اسألنا على واتساب لحد ما تتكتب.'],

  /* gifts */
  gifts_kicker: ['Custom gifts', 'هدايا مخصوصة'],
  gifts_h: ['A gift nobody <span>else has.</span>', 'هدية <span>محدش عنده زيها.</span>'],
  gifts_sub: ['Pick a design you like. We make it yours.', 'اختار التصميم اللي عاجبك، وإحنا نخليه بتاعك.'],
  gifts_empty_t: ['Otto is preparing the gift designs.', 'Otto بيجهّز تصميمات الهدايا.'],
  gifts_empty_p: ['Tell us your idea on WhatsApp.', 'قولنا فكرتك على واتساب.'],
  ask_gift: ['Ask for a gift', 'اطلب هدية'],
  gift_spec: ['Your name on it', 'عليها اسمك'],
  gift_write: ['Add name', 'اكتب اسمك'],
  gift_name: ['Name on the keychain', 'الاسم اللي على المادلية'],
  gift_name_ph: ['e.g. BLOBBY', 'مثلًا: BLOBBY'],
  gift_name_hint: ['Up to {n} letters. We print it exactly as you write it.', 'لحد {n} حرف. هنطبعه زي ما تكتبه بالظبط.'],
  gift_name_err: ['Write the name you want on it.', 'اكتب الاسم اللي عايزه عليها.'],
  choose_design: ['Choose this design', 'اختار التصميم ده'],
  otto_thinking_alt: ['Otto thinking', 'Otto بيفكر'],

  /* 404 */
  nf_t: ["Otto couldn't find this page.", 'Otto ملقاش الصفحة دي.'],
  nf_home: ['Back home', 'ارجع للرئيسية'],
  otto_question_alt: ['Otto holding a big question mark', 'Otto ماسك علامة استفهام كبيرة'],

  skip: ['Skip to content', 'روح للمحتوى']
};

const T = (k, vars) => {
  const e = D[k]; let s = e ? (lang === 'ar' && e[1] ? e[1] : e[0]) : k;
  if (vars) for (const v in vars) s = s.split(`{${v}}`).join(vars[v]);
  return s;
};
/* plain text version (no HTML tags) for aria-labels, alt text and WhatsApp messages */
const TT = (k, vars) => T(k, vars).replace(/<[^>]+>/g, '');

function applyT(scope = document) {
  scope.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = T(el.dataset.t); });
  scope.querySelectorAll('[data-t-alt]').forEach(el => { el.alt = TT(el.dataset.tAlt); });
  scope.querySelectorAll('[data-t-aria]').forEach(el => { el.setAttribute('aria-label', TT(el.dataset.tAria)); });
  scope.querySelectorAll('[data-t-wa]').forEach(el => { el.dataset.wa = TT(el.dataset.tWa); });
}
function setLang(l) { try { localStorage.setItem(KEY, l); } catch {} location.reload(); }

window.FORMEK_I18N = { lang, T, TT, applyT, setLang, rtl: lang === 'ar' };
}
