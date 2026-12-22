/* Shared header, footer, cart drawer, floating WhatsApp button and preview switch for every FORMEK page. */
{
const { T, TT, applyT, setLang, lang } = window.FORMEK_I18N;
const page = document.body.dataset.page || 'home';
const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
/* In the Claude preview, outside links must be plain links; on the live site they open in a new tab. */
const nested = location.hash === '#inner';
const EXT = (!framed || nested) ? ' target="_blank" rel="noopener"' : '';
const waUrl = t => `https://wa.me/${FORMEK.whatsapp}?text=${encodeURIComponent(t)}`;

/* Sticker image: WebP with PNG fallback */
const pic = (name, altKey, w, h, cls = 'sticker', extra = '') =>
  `<picture class="pc"><source srcset="assets/stickers/${name}.webp" type="image/webp"><img class="${cls}" src="assets/stickers/${name}.png" alt="${altKey ? TT(altKey) : ''}" width="${w}" height="${h}"${extra}></picture>`;
window.FORMEK_PIC = pic;

/* Translate the page's own text first */
applyT(document);

const links = [
  ['shop.html', 'nav_shop', 'shop'],
  ['print.html', 'nav_print', 'print'],
  ['gifts.html', 'nav_gifts', 'gifts'],
  ['index.html#how', 'nav_how', '']
];
const bag = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const other = lang === 'ar' ? 'en' : 'ar';

document.getElementById('nav').outerHTML = `<header class="nav" id="nav"><div class="wrap">
  <a class="logo" href="index.html" aria-label="${TT('home_label')}"><img src="assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK" width="600" height="171"></a>
  <ul id="menu">${links.map(([h, k, p]) => `<li><a href="${h}"${p && p === page ? ' aria-current="page"' : ''}>${T(k)}</a></li>`).join('')}</ul>
  <button class="burger" id="burger" aria-label="${TT('open_menu')}" aria-expanded="false" aria-controls="menu"><span></span></button>
  <button class="langbtn" id="langBtn" lang="${other}" aria-label="${TT('lang_aria')}">${T('lang_btn')}</button>
  <button class="btn cartbtn" id="openCart" aria-label="${TT('open_cart')}">${bag}<span class="t">${T('cart')}</span><span class="n" id="cartCount">0</span></button>
</div></header>`;
document.getElementById('langBtn').addEventListener('click', () => setLang(other));

const tiktok = FORMEK.tiktok
  ? `<li><a href="${FORMEK.tiktok}"${EXT}>${T('f_tt')}</a></li>`
  : `<li class="soon">${T('f_tt')} · ${T('f_soon')}</li>`;

document.getElementById('foot').outerHTML = `<footer class="foot dark"><div class="wrap">
  <div class="top">
    <div class="fcrew">${pic('crew-wave-bye', 'crew_bye_alt', 700, 665)}</div>
    <div class="brand"><img class="logo" src="assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK" width="600" height="171"><p class="tag" lang="en" dir="ltr">Form your idea.</p></div>
    <div><h4>${T('f_shop')}</h4><ul><li><a href="shop.html">${T('f_all')}</a></li></ul></div>
    <div><h4>${T('f_services')}</h4><ul><li><a href="print.html">${T('nav_print')}</a></li><li><a href="gifts.html">${T('f_gifts')}</a></li><li><a href="index.html#how">${T('nav_how')}</a></li></ul></div>
    <div><h4>${T('f_contact')}</h4><ul>
      <li><a href="${waUrl(TT('wa_hi'))}"${EXT}>${T('f_wa')} <span dir="ltr">${FORMEK.whatsappDisplay}</span></a></li>
      <li><a href="https://instagram.com/${FORMEK.instagram}"${EXT}>${T('f_ig')} <span dir="ltr">@${FORMEK.instagram}</span></a></li>
      ${tiktok}
      <li>${T('f_pickup')}</li></ul></div>
  </div>
  <div class="bottom"><span>${T('f_studio')}</span><span dir="ltr">© ${new Date().getFullYear()} FORMEK</span></div>
</div></footer>

<div class="fab" id="fab">
  <div class="fabbub" id="fabBub" hidden><p>${T('fab_bubble')}</p><button class="fabx" id="fabX" aria-label="${TT('close_bubble')}">✕</button></div>
  <a class="fabbtn" href="${waUrl(TT('wa_hi'))}" aria-label="${TT('fab_aria')}">${pic('otto-phone', '', 600, 517, '')}</a>
</div>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" aria-hidden="true">
  <div class="dh"><h2 id="cartTitle">${T('your_cart')}</h2><button class="x" id="closeCart" aria-label="${TT('close_cart')}">✕</button></div>
  <div class="dbody" id="dbody"></div><div class="dfoot" id="dfoot"></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"><span class="ti" id="toastImg" hidden>${pic('otto-noted', '', 485, 600, '')}</span><span id="toastTxt"></span></div>

<div class="wam" id="wam" role="dialog" aria-modal="true" aria-labelledby="wamT" hidden>
  <form class="wbox form" id="wamForm" novalidate>
    <button type="button" class="wx" id="wamX" aria-label="${TT('close')}">✕</button>
    <img class="sticker" src="assets/stickers/blobby_wave_hi.webp" alt="" width="453" height="640">
    <h3 id="wamT">${T('wam_t')}</h3>
    <p class="pick">${T('wam_p')}</p>
    <label for="wamName">${T('your_name')}</label><input id="wamName" name="name" autocomplete="name" maxlength="60" required>
    <p class="err" id="wamErr"></p>
    <div class="hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
    <div id="wamGo"><button class="btn full" type="submit">${T('wam_go')}</button></div>
    <p class="wnum">${T('wam_or')} <b dir="ltr">${FORMEK.whatsappDisplay}</b></p>
  </form>
</div>

<div class="phonebox" id="phonebox" aria-hidden="true"><div><div class="phone"><iframe id="phoneFrame" title="FORMEK on a phone"></iframe></div><p class="phonecap">Phone view · 390 px</p></div></div>
<div class="pv" id="pv" role="group" aria-label="Preview size"><button id="pvD" aria-pressed="true">Desktop</button><button id="pvM" aria-pressed="false">Mobile</button></div>`;

/* Floating WhatsApp bubble
   - phones under 480px: only the round Otto button, never the bubble
   - larger screens: shows once per visit, 3 s after the page opens, for about 12 s;
     it steps aside whenever it would cover a button, link, picture or text
   - closing it with ✕ hides it for good */
const BUBKEY = 'formek-otto-bubble-closed';
let closed = false, shown = false;
try { closed = localStorage.getItem(BUBKEY) === '1'; shown = sessionStorage.getItem(BUBKEY) === '1'; } catch {}
const bub = document.getElementById('fabBub'), fab = document.getElementById('fab');
const wide = () => innerWidth >= 480;
const BUSY = 'a,button,input,textarea,select,label,summary,p,h1,h2,h3,h4,li,dt,dd,img,svg,.btn,.price,.stamp,.bubble,.badge,.chip';
function covers() {
  const r = bub.getBoundingClientRect(); if (!r.width) return false;
  for (let x = 0; x <= 4; x++) for (let y = 0; y <= 2; y++) {
    const px = r.left + 4 + (r.width - 8) * x / 4, py = r.top + 4 + (r.height - 8) * y / 2;
    const under = document.elementsFromPoint(px, py).find(el => !fab.contains(el));
    if (under && under.closest(BUSY)) return true;
  }
  return false;
}
let live = false;
const place = () => {
  if (!live) return;
  bub.hidden = false;
  const clash = !wide() || fab.classList.contains('away') || covers();
  bub.classList.toggle('on', !clash);
  bub.style.visibility = clash ? 'hidden' : '';
};
if (!closed && !shown && wide()) {
  try { sessionStorage.setItem(BUBKEY, '1'); } catch {}
  setTimeout(() => { live = true; place(); }, 3000);
  setTimeout(() => { live = false; bub.classList.remove('on'); setTimeout(() => bub.hidden = true, 250); }, 15000);
  addEventListener('scroll', () => requestAnimationFrame(place), { passive: true });
  addEventListener('resize', place);
}
document.getElementById('fabX').addEventListener('click', () => {
  live = false; bub.hidden = true;
  try { localStorage.setItem(BUBKEY, '1'); } catch {}
});
}

/* Back buttons: go to the previous page on this site, otherwise home */
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  let same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  if (same && history.length > 1) history.back(); else location.href = b.getAttribute('href') || 'index.html';
}));
