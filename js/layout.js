/* Shared header, footer, cart drawer and preview switch for every FORMEK page. */
{
const page = document.body.dataset.page || 'home';
const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
/* In the Claude preview, outside links must be plain links; on the live site they open in a new tab. */
const nested = location.hash === '#inner';
const EXT = (!framed || nested) ? ' target="_blank" rel="noopener"' : '';
const waUrl = t => `https://wa.me/${FORMEK.whatsapp}?text=${encodeURIComponent(t)}`;
const links = [
  ['shop.html', 'Shop', 'shop'],
  ['print.html', 'Print service', 'print'],
  ['gifts.html', 'Gifts', 'gifts'],
  ['index.html#how', 'How to order', '']
];
const bag = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

document.getElementById('nav').outerHTML = `<header class="nav" id="nav"><div class="wrap">
  <a class="logo" href="index.html" aria-label="FORMEK home"><img src="assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK" width="600" height="171"></a>
  <ul id="menu">${links.map(([h, t, k]) => `<li><a href="${h}"${k && k === page ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
  <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span></button>
  <button class="btn cartbtn" id="openCart" aria-label="Open cart">${bag}<span class="t">Cart</span><span class="n" id="cartCount">0</span></button>
</div></header>`;

document.getElementById('foot').outerHTML = `<footer class="foot dark"><div class="wrap">
  <div class="top">
    <div class="brand"><img class="logo" src="assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK" width="600" height="171"><p class="tag">Form your idea.</p></div>
    <div><h4>Shop</h4><ul><li><a href="shop.html">All products</a></li></ul></div>
    <div><h4>Services</h4><ul><li><a href="print.html">Print service</a></li><li><a href="gifts.html">Custom gifts</a></li><li><a href="index.html#how">How to order</a></li></ul></div>
    <div><h4>Contact</h4><ul><li><a href="${waUrl('Hi FORMEK! 🧡')}"${EXT}>WhatsApp ${FORMEK.whatsappDisplay}</a></li><li><a href="https://instagram.com/${FORMEK.instagram}"${EXT}>Instagram @${FORMEK.instagram}</a></li><li>Pickup: Sheraton, Cairo</li></ul></div>
  </div>
  <div class="bottom"><span>3D printing studio · Cairo</span><span>© ${new Date().getFullYear()} FORMEK</span></div>
</div><img class="cat sticker" src="assets/stickers/cat_slow_blink.webp" alt="" aria-hidden="true" width="480" height="640"></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" aria-hidden="true">
  <div class="dh"><h2 id="cartTitle">Your cart</h2><button class="x" id="closeCart" aria-label="Close cart">✕</button></div>
  <div class="dbody" id="dbody"></div><div class="dfoot" id="dfoot"></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<div class="wam" id="wam" role="dialog" aria-modal="true" aria-labelledby="wamT" hidden>
  <form class="wbox form" id="wamForm" novalidate>
    <button type="button" class="wx" id="wamX" aria-label="Close">✕</button>
    <img class="sticker" src="assets/stickers/blobby_wave_hi.webp" alt="" width="453" height="640">
    <h3 id="wamT">Before we chat</h3>
    <p class="pick">Tell us your name so we know who's messaging.</p>
    <label for="wamName">Your name</label><input id="wamName" name="name" autocomplete="name" maxlength="60" required>
    <p class="err" id="wamErr"></p>
    <div class="hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
    <div id="wamGo"><button class="btn full" type="submit">Continue to WhatsApp</button></div>
    <p class="wnum">Or message us on WhatsApp: <b>${FORMEK.whatsappDisplay}</b></p>
  </form>
</div>

<div class="phonebox" id="phonebox" aria-hidden="true"><div><div class="phone"><iframe id="phoneFrame" title="FORMEK on a phone"></iframe></div><p class="phonecap">Phone view · 390 px</p></div></div>
<div class="pv" id="pv" role="group" aria-label="Preview size"><button id="pvD" aria-pressed="true">Desktop</button><button id="pvM" aria-pressed="false">Mobile</button></div>`;
}

/* Back buttons: go to the previous page on this site, otherwise home */
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  let same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  if (same && history.length > 1) history.back(); else location.href = 'index.html';
}));
