{
const C = window.FORMEK;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const egp = n => Number(n || 0).toLocaleString('en-US') + ' EGP';
const wa = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
const here = location.pathname.split('/').pop() || 'index.html';
const nested = location.hash === '#inner';
const EXT = (!framed || nested) ? ' target="_blank" rel="noopener"' : '';
if (!framed || nested) document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
const NAMEKEY = 'formek-name-v1';
const savedName = () => { try { return localStorage.getItem(NAMEKEY) || ''; } catch { return ''; } };

/* ---------- preview switch (Claude preview only, never on the live site) ---------- */
if (framed && location.hash !== '#inner' && window.innerWidth > 640) {
  const root = document.documentElement, fr = $('#phoneFrame');
  const set = m => {
    root.classList.toggle('mobile-view', m);
    $('#pvD').setAttribute('aria-pressed', !m); $('#pvM').setAttribute('aria-pressed', m);
    if (m && !fr.getAttribute('src')) fr.src = here + '#inner';
    try { history.replaceState(null, '', m ? '#mobile' : location.pathname); } catch {}
  };
  root.classList.add('show-pv');
  $('#pvD').addEventListener('click', () => set(false));
  $('#pvM').addEventListener('click', () => set(true));
  set(location.hash === '#mobile');
}

/* ---------- WhatsApp links: any element with data-wa ---------- */
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.wa.replace(/\\n/g, '\n')));

/* ---------- mobile menu ---------- */
const nav = $('#nav'), burger = $('#burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---------- products ---------- */
const products = (C.products || []).filter(p => p && p.id && p.name);
const byId = id => products.find(p => p.id === id);
const canBuy = p => p && (p.status === 'Ready to order' || p.status === 'Made to order');

function card(p) {
  const sold = p.status === 'Sold out';
  const badge = sold ? '' : `<span class="badge">${p.status === 'Made to order' ? 'Made to order' : 'Ready'}</span>`;
  const img = p.photos && p.photos[0] ? `<img src="${esc(p.photos[0])}" alt="${esc(p.name)}" loading="lazy">` : '';
  const action = sold
    ? `<a class="btn navy" href="${wa(`Hi FORMEK! 🧡 Will ${p.name} be restocked?`)}"${EXT}>Ask about restock</a>`
    : `<button class="btn" data-add="${esc(p.id)}">Add to cart</button>`;
  return `<article class="card${sold ? ' sold' : ''}">
    ${badge}<div class="ph">${img}</div>${sold ? '<span class="stamp">Sold out</span>' : ''}
    <h3>${esc(p.name)}</h3><p class="spec">${esc([p.size, p.material].filter(Boolean).join(' · '))}</p>
    <p class="price">${egp(p.price)}</p>
    ${p.status === 'Made to order' && p.readyIn ? `<p class="ready">Ready in ${esc(p.readyIn)}</p>` : ''}
    ${action}</article>`;
}
const ghost = () => `<article class="card ghost" aria-hidden="true"><span class="badge">Soon</span>
  <div class="ph">Your first product<br>goes here</div><h3>Product name</h3><p class="spec">Size · Material</p>
  <p class="price" style="color:#c9c6c7">— EGP</p><span class="btn">Add to cart</span></article>`;
const sorted = () => [...products].sort((a, b) => (b.featured === true) - (a.featured === true));

/* home: the drop */
const dropGrid = $('#dropGrid');
if (dropGrid) {
  if (products.length) dropGrid.innerHTML = sorted().slice(0, 4).map(card).join('');
  else { dropGrid.innerHTML = Array.from({ length: 4 }, ghost).join(''); $('#dropNote').hidden = false; }
}

/* home: promo slider (newest products first, then what FORMEK offers) */
const track = $('#pTrack');
if (track) {
  const newest = products.filter(p => p.status !== 'Sold out').slice(-3).reverse();
  track.insertAdjacentHTML('afterbegin', newest.map(p => `<article class="slide s-navy prod" aria-roledescription="slide">
    <div><p class="kicker">New drop</p><h3><span>${esc(p.name)}</span></h3>
      <p>${esc(p.description || [p.size, p.material].filter(Boolean).join(' · '))}</p>
      <span class="price">${egp(p.price)}</span><button class="btn" data-add="${esc(p.id)}">Add to cart</button></div>
    <div class="art"><div class="ph"><i class="ring"></i>
      <i class="br" style="top:0;left:0;border-right:0;border-bottom:0"></i><i class="br" style="top:0;right:0;border-left:0;border-bottom:0"></i>
      <i class="br" style="bottom:0;left:0;border-right:0;border-top:0"></i><i class="br" style="bottom:0;right:0;border-left:0;border-top:0"></i>
      ${p.photos && p.photos[0] ? `<img src="${esc(p.photos[0])}" alt="${esc(p.name)}">` : ''}</div></div>
    <span class="stamp">${p.status === 'Made to order' ? 'Made to order' : 'Ready to order'}</span></article>`).join(''));
  const slides = [...track.children], dots = $('#pDots');
  slides.forEach((s, i) => s.setAttribute('aria-label', `${i + 1} of ${slides.length}`));
  dots.innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join('');
  let cur = 0, timer = null, paused = false;
  const go = i => { cur = (i + slides.length) % slides.length; track.scrollTo({ left: slides[cur].offsetLeft - track.offsetLeft, behavior: 'smooth' }); };
  const mark = () => [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === cur));
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur) { cur = i; } mark(); }, { passive: true });
  dots.addEventListener('click', e => { const b = e.target.closest('button'); const i = [...dots.children].indexOf(b); if (i > -1) { go(i); restart(); } });
  $('#pPrev').addEventListener('click', () => { go(cur - 1); restart(); });
  $('#pNext').addEventListener('click', () => { go(cur + 1); restart(); });
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(cur + 1); restart(); } if (e.key === 'ArrowLeft') { go(cur - 1); restart(); } });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function restart() { clearInterval(timer); if (!still && slides.length > 1) timer = setInterval(() => { if (!paused && !document.hidden) go(cur + 1); }, 4500); }
  ['mouseenter', 'focusin', 'touchstart'].forEach(ev => $('#promo').addEventListener(ev, () => paused = true, { passive: true }));
  ['mouseleave', 'focusout', 'touchend'].forEach(ev => $('#promo').addEventListener(ev, () => paused = false, { passive: true }));
  mark(); restart();
}

/* shop: filters + grid */
const shopGrid = $('#shopGrid');
if (shopGrid) {
  const cats = C.categories || [];
  const chips = $('#chips'), empty = $('#shopEmpty'), countEl = $('#shopCount');
  let cat = (location.hash || '').slice(1);
  if (!cats.some(c => slug(c) === cat)) cat = '';
  function slug(c) { return c.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function drawShop() {
    chips.innerHTML = [['', 'All', products.length], ...cats.map(c => [slug(c), c, products.filter(p => p.category === c).length])]
      .map(([k, t, n]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === cat}">${esc(t)} <span>${n}</span></button>`).join('');
    const list = sorted().filter(p => !cat || slug(p.category || '') === cat);
    shopGrid.innerHTML = list.map(card).join('');
    shopGrid.hidden = !list.length;
    empty.hidden = !!list.length;
    $('#emptyTitle').textContent = products.length ? 'Nothing here yet.' : 'The printers are warming up.';
    $('#emptyText').textContent = products.length ? 'New pieces in this category are on the way. Check the others meanwhile.' : "The first drop is coming soon. Follow @formek.3d so you don't miss it.";
    countEl.textContent = products.length ? `${list.length} piece${list.length === 1 ? '' : 's'}` : '';
  }
  chips.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat; drawShop();
    try { history.replaceState(null, '', cat ? '#' + cat : location.pathname); } catch {}
  });
  drawShop();
}

/* ---------- cart (saved in this browser) ---------- */
const KEY = 'formek-cart-v1';
let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
for (const id in cart) if (!canBuy(byId(id))) delete cart[id];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
const lines = () => Object.entries(cart).map(([id, q]) => ({ p: byId(id), q })).filter(l => l.p);
const count = () => lines().reduce((s, l) => s + l.q, 0);
const total = () => lines().reduce((s, l) => s + l.q * Number(l.p.price || 0), 0);
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); };

function add(id) {
  const p = byId(id); if (!canBuy(p)) return;
  const q = cart[id] || 0;
  if (q >= C.maxQty) { openCart(); return; }
  cart[id] = q + 1; save(); render(); toast(`${p.name} added to cart`);
}
function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, C.maxQty); save(); render(); }

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim'), body = $('#dbody'), foot = $('#dfoot');
let view = 'cart', lastFocus = null;
function openCart() { lastFocus = document.activeElement; view = 'cart'; render(); drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#closeCart').focus(); }
function closeCart() { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
scrim.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('on')) closeCart(); });

function render() {
  $('#cartCount').textContent = count();
  if (view === 'checkout') return renderCheckout();
  const ls = lines();
  if (!ls.length) {
    body.innerHTML = `<div class="empty"><img class="sticker" src="assets/stickers/blobby_thinking.webp" alt="" width="448" height="640">
      <h3>Your cart is empty</h3><p>${products.length ? 'Pick something from the shop.' : 'New pieces are on the way. Follow us for the first drop.'}</p>
      <a class="btn" href="shop.html">Go to the shop</a></div>`;
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = ls.map(({ p, q }) => `<div class="cline">
    <div class="th">${p.photos && p.photos[0] ? `<img src="${esc(p.photos[0])}" alt="">` : ''}</div>
    <div><h3>${esc(p.name)}</h3><p class="lp">${egp(p.price)}</p>
      <div class="qty"><button data-dec="${esc(p.id)}" aria-label="Less ${esc(p.name)}">−</button><span>${q}</span>
      <button data-inc="${esc(p.id)}" aria-label="More ${esc(p.name)}" ${q >= C.maxQty ? 'disabled' : ''}>+</button></div>
      ${q >= C.maxQty ? `<p class="maxnote">Need more? <a href="${wa(`Hi FORMEK! 🧡 I'd like more than ${C.maxQty} of ${p.name}.`)}"${EXT}>Message us on WhatsApp</a></p>` : ''}
      <button class="rm" data-rm="${esc(p.id)}">Remove</button></div>
    <span class="lt">${egp(q * p.price)}</span></div>`).join('');
  foot.innerHTML = `<div class="total"><span>Total</span><b>${egp(total())}</b></div>
    <p class="pick">${esc(C.pickup)} · No delivery yet</p>
    <button class="btn full" id="toCheckout">Checkout</button>`;
}

function renderCheckout() {
  const ls = lines();
  if (!ls.length) { view = 'cart'; return render(); }
  body.innerHTML = `<form class="form" id="coForm" novalidate>
    <h3>Almost done</h3><p class="pick" style="margin-top:6px">We'll open WhatsApp with your order ready to send.</p>
    <label for="cName">Your name</label><input id="cName" name="name" autocomplete="name" maxlength="60" required value="${esc(savedName())}">
    <p class="err" id="eName"></p>
    <label for="cPhone">WhatsApp number</label><input id="cPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" required>
    <p class="err" id="ePhone"></p>
    <div class="hp" aria-hidden="true"><label for="cWeb">Website</label><input id="cWeb" name="website" tabindex="-1" autocomplete="off"></div>
    <div class="summary">${ls.map(({ p, q }) => `<div><span>${esc(p.name)} × ${q}</span><span>${egp(q * p.price)}</span></div>`).join('')}
      <div style="font-weight:900;border-top:2px solid #d8d6d7;margin-top:6px;padding-top:8px"><span>Total</span><span>${egp(total())}</span></div></div>
    <button type="button" class="back" id="backCart">← Back to cart</button></form>`;
  foot.innerHTML = `<p class="pick">${esc(C.pickup)}</p><button class="btn full" id="confirm" type="submit" form="coForm">Confirm & open WhatsApp</button>`;
}

/* ---------- order ---------- */
function normPhone(v) {
  let d = String(v).replace(/[\s\-().]/g, '');
  if (d.startsWith('+20')) d = '0' + d.slice(3); else if (d.startsWith('0020')) d = '0' + d.slice(4);
  return /^01[0125]\d{8}$/.test(d) ? d : null;
}
function message(name, phone, orderNo, saved) {
  const items = lines().map(({ p, q }) => `• ${p.name} × ${q} — ${egp(q * p.price)}`).join('\n');
  return [`Hi FORMEK! 🧡 I'd like to place an order.`, '',
    orderNo ? `Order: ${orderNo}` : (saved === false ? 'Order not saved online' : null),
    `Name: ${name}`, `Phone: ${phone}`, '', items, '', `Total: ${egp(total())}`, C.pickup
  ].filter(l => l !== null).join('\n');
}
async function saveOrder(payload) {
  if (!C.orderEndpoint) return { skipped: true };
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 5000);
  try {
    const r = await fetch(C.orderEndpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctrl.signal });
    const j = await r.json(); return j && j.ok ? { orderNo: j.orderNo } : { failed: true };
  } catch { return { failed: true }; } finally { clearTimeout(t); }
}
async function submit(e) {
  e.preventDefault();
  const f = e.target, name = f.name.value.trim(), phone = normPhone(f.phone.value), hp = f.website.value;
  $('#eName').textContent = name.length < 2 ? 'Please write your name.' : '';
  $('#ePhone').textContent = phone ? '' : 'Use an Egyptian mobile number like 01xxxxxxxxx.';
  if (name.length < 2 || !phone || hp) return;
  try { localStorage.setItem(NAMEKEY, name); } catch {}
  const btn = $('#confirm'); btn.disabled = true; btn.textContent = 'Saving your order…';
  const res = await saveOrder({ name, phone, website: hp, items: lines().map(({ p, q }) => ({ id: p.id, qty: q })) });
  const url = wa(message(name, phone, res.orderNo, res.skipped ? undefined : !res.failed));
  if (framed) return showDone(url, res.orderNo);     /* preview inside Claude: the link must be tapped */
  cart = {}; save();
  window.location.href = url;                       /* live site: same tab, works on iPhone Safari */
}
function showDone(url, orderNo) {
  body.innerHTML = `<div class="done"><img class="sticker" src="assets/stickers/blobby_dm_to_order.webp" alt="" width="478" height="640">
    <h3>${orderNo ? `Order ${esc(orderNo)}` : 'Order ready'}</h3><p>Tap below to send it on WhatsApp. We reply in minutes.</p>
    <a class="btn full" id="goWa" data-direct href="${url}"${EXT}>Open WhatsApp</a></div>`;
  foot.innerHTML = `<p class="pick">${esc(C.pickup)}</p>`;
  $('#goWa').addEventListener('click', () => { cart = {}; save(); $('#cartCount').textContent = 0; });
}

/* ---------- name step before any WhatsApp chat ---------- */
const wam = $('#wam'), wamForm = $('#wamForm'), wamGo = $('#wamGo');
let pendingText = '', wamFocus = null;
const goBtn = '<button class="btn full" type="submit">Continue to WhatsApp</button>';
function askName(text) {
  pendingText = text; wamFocus = document.activeElement;
  wamForm.name.value = savedName(); $('#wamErr').textContent = ''; wamGo.innerHTML = goBtn;
  wam.hidden = false; setTimeout(() => wamForm.name.focus(), 30);
}
function closeName() { wam.hidden = true; wamFocus && wamFocus.focus(); }
$('#wamX').addEventListener('click', closeName);
wam.addEventListener('click', e => { if (e.target === wam) closeName(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !wam.hidden) closeName(); });
wamForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = wamForm.name.value.trim().replace(/\s+/g, ' ');
  if (wamForm.website.value) return;
  if (name.length < 2) { $('#wamErr').textContent = 'Please write your name.'; return; }
  try { localStorage.setItem(NAMEKEY, name); } catch {}
  const hi = 'Hi FORMEK! 🧡';
  const t = pendingText.startsWith(hi) ? pendingText.replace(hi, `${hi} This is ${name}.`) : `${hi} This is ${name}.\n\n${pendingText}`;
  const url = wa(t);
  if (!framed) { window.location.href = url; return; }      /* live site: straight to WhatsApp */
  wamGo.innerHTML = `<a class="btn full" data-direct href="${url}"${EXT}>Open WhatsApp</a>`;   /* preview: tap to open */
  wamGo.querySelector('a').focus();
});
document.addEventListener('click', e => {
  const l = e.target.closest('a[href^="https://wa.me/"]');
  if (!l || l.hasAttribute('data-direct')) return;
  e.preventDefault();
  let text = ''; try { text = new URL(l.href).searchParams.get('text') || ''; } catch {}
  askName(text || 'Hi FORMEK! 🧡');
}, true);

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-rm],#toCheckout,#backCart');
  if (!t) return;
  if (t.dataset.add) add(t.dataset.add);
  else if (t.dataset.inc) setQty(t.dataset.inc, (cart[t.dataset.inc] || 0) + 1);
  else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
  else if (t.dataset.rm) setQty(t.dataset.rm, 0);
  else if (t.id === 'toCheckout') { view = 'checkout'; render(); setTimeout(() => $('#cName')?.focus(), 50); }
  else if (t.id === 'backCart') { view = 'cart'; render(); }
});
document.addEventListener('submit', e => { if (e.target.id === 'coForm') submit(e); });

/* ---------- stickers pop in on scroll ---------- */
const pops = document.querySelectorAll('.pop');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .2 });
  pops.forEach(el => io.observe(el));
} else pops.forEach(el => el.classList.add('in'));

render();
}
