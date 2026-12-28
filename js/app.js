{
const C = window.FORMEK, I = window.FORMEK_I18N, { T, TT, lang } = I, pic = window.FORMEK_PIC;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const egp = n => `${Number(n || 0).toLocaleString('en-US')} ${T('egp')}`;
const wa = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
const here = location.pathname.split('/').pop() || 'index.html';
const nested = location.hash === '#inner';
const EXT = (!framed || nested) ? ' target="_blank" rel="noopener"' : '';
if (!framed || nested) document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
const NAMEKEY = 'formek-name-v1';
const savedName = () => { try { return localStorage.getItem(NAMEKEY) || ''; } catch { return ''; } };
const lock = on => document.body.classList.toggle('lock', on);

/* ---------- preview switch (Claude preview only, never on the live site) ---------- */
if (framed && location.hash !== '#inner' && window.innerWidth > 640) {
  const root = document.documentElement, fr = $('#phoneFrame');
  const set = m => {
    root.classList.toggle('mobile-view', m);
    $('#pvD').setAttribute('aria-pressed', !m); $('#pvM').setAttribute('aria-pressed', m);
    if (m && !fr.getAttribute('src')) fr.src = here + location.search + '#inner';
    try { history.replaceState(null, '', m ? location.search + '#mobile' : location.pathname + location.search); } catch {}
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

/* ---------- products (from js/products.js) ---------- */
/* offers (js/products.js): each one runs by itself from `starts` to `ends`. A piece takes the biggest offer it is in. */
const offersOn = () => (C.offers || []).filter(o => Date.now() < Date.parse(o.ends) && !(Date.now() < Date.parse(o.starts)));
const inOffer = (o, id) => o.items === 'all' || (Array.isArray(o.items) && o.items.includes(String(id).split('::')[0]));
const offPct = p => Math.max(0, ...offersOn().filter(o => inOffer(o, p.id)).map(o => o.percent));
const priceNow = p => Math.round(Number(p.price || 0) * (100 - offPct(p)) / 100);
const priceHTML = p => offPct(p)
  ? `<span class="sr">${T('sale_was')} </span><s>${egp(p.price)}</s> <span class="sr">${T('sale_now')} </span><b class="now">${egp(priceNow(p))}</b> <span class="off" dir="ltr">-${offPct(p)}%</span>`
  : egp(p.price);
{
  const pieces = [...(window.FORMEK_PRODUCTS || []), ...(C.gifts || [])], on = offersOn().filter(o => pieces.some(p => p && inOffer(o, p.id)));
  const till = t => new Date(t).toLocaleString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true });
  if (on.length) {
    const bar = document.createElement('div'); bar.className = 'salebar';
    bar.innerHTML = on.sort((a, b) => b.percent - a.percent).slice(0, 3).map(o => `<p><b>${esc(TT(o.items === 'all' ? 'sale_h' : 'sale_h_some', { t: (lang === 'ar' && o.name_ar) || o.name_en || o.name_ar, n: o.percent }))}</b> <span>${esc(TT('sale_until', { t: till(o.ends) }))}</span></p>`).join('');
    $('#main').prepend(bar);
  }
  const next = Math.min(...(C.offers || []).flatMap(o => [Date.parse(o.starts), Date.parse(o.ends)]).filter(t => t > Date.now()));
  if (next - Date.now() < 2e9) setTimeout(() => location.reload(), next - Date.now() + 1000);
}

const products = (window.FORMEK_PRODUCTS || []).map(p => p && ({ ...p, name_en: p.name_en || p.name, description_en: p.description_en || p.description }))
  .filter(p => p && p.id && p.name_en).map(p => ({
  ...p, images: Array.isArray(p.images) ? p.images.filter(Boolean) : (p.images ? [p.images] : [])
}));
/* personalised gifts (js/config.js): each name is its own cart line, saved under "gift-id::NAME" */
const giftDefs = (C.gifts || []).filter(g => g && g.id && g.name && g.price > 0 && g.maxLetters > 0);
const cleanName = (v, max) => [...String(v ?? '').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
const giftById = key => {
  const i = String(key).indexOf('::'); if (i < 1) return;
  const g = giftDefs.find(x => x.id === key.slice(0, i)), custom = g && cleanName(key.slice(i + 2), g.maxLetters);
  return custom ? { id: key, custom, name_en: `${g.name}: "${custom}"`, name_ar: `${g.name_ar || g.name}: \u2066"${custom.replace(/ /g, "\u00a0")}"\u2069`, price: g.price, images: g.photo ? [g.photo] : [], soldOut: g.soldOut } : undefined;
};
const byId = id => products.find(p => p.id === id) || giftById(id);
const canBuy = p => p && !p.soldOut;
const pName = p => (lang === 'ar' && p.name_ar) || p.name_en;
const enName = p => p.name_en;
const pDesc = p => (lang === 'ar' && p.description_ar) || p.description_en || '';
const catName = c => TT('cat_' + c) === 'cat_' + c ? c : TT('cat_' + c);
const pLink = p => `product.html?id=${encodeURIComponent(p.id)}`;
const newestFirst = () => [...products].reverse();

function card(p) {
  const sold = !canBuy(p);
  const img = p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(pName(p))}" loading="lazy">` : '';
  const action = sold
    ? `<a class="btn navy" href="${wa(TT('wa_restock', { name: enName(p) }))}"${EXT}>${T('ask_restock')}</a>`
    : `<button class="btn" data-add="${esc(p.id)}">${T('add_cart')}</button>`;
  return `<article class="card${sold ? ' sold' : ''}">
    ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
    <a class="ph" href="${pLink(p)}" aria-label="${esc(TT('view', { name: pName(p) }))}">${img}</a>${sold ? `<span class="stamp">${T('sold_out')}</span>` : ''}
    <h3><a href="${pLink(p)}">${esc(pName(p))}</a></h3><p class="spec" dir="auto">${esc([p.size, p.category && catName(p.category)].filter(Boolean).join(' · '))}</p>
    <p class="price">${priceHTML(p)}</p>
    ${action}</article>`;
}

/* home: promo slider (3 newest products first, then the ads) */
const track = $('#pTrack');
if (track) {
  const newest = C.productsInSlider ? newestFirst().filter(canBuy).slice(0, 3) : [];
  track.insertAdjacentHTML('afterbegin', newest.map(p => `<article class="slide s-navy prod" dir="${I.rtl ? 'rtl' : 'ltr'}" aria-roledescription="slide">
    <div><p class="kicker">${esc(p.badge || TT('new_drop'))}</p><h3><span>${esc(pName(p))}</span></h3>
      <p>${esc(pDesc(p) || [p.size, p.category && catName(p.category)].filter(Boolean).join(' · '))}</p>
      <span class="price">${priceHTML(p)}</span><button class="btn" data-add="${esc(p.id)}">${T('add_cart')}</button></div>
    <a class="art${p.cutout ? ' cut' : ''}" href="${pLink(p)}"><div class="ph"><i class="ring"></i>
      <i class="br" style="top:0;left:0;border-right:0;border-bottom:0"></i><i class="br" style="top:0;right:0;border-left:0;border-bottom:0"></i>
      <i class="br" style="bottom:0;left:0;border-right:0;border-top:0"></i><i class="br" style="bottom:0;right:0;border-left:0;border-top:0"></i>
      ${p.cutout || p.images[0] ? `<img src="${esc(p.cutout || p.images[0])}" alt="${esc(pName(p))}">` : ''}</div></a></article>`).join(''));
  const slides = [...track.children], dots = $('#pDots');
  slides.forEach((s, i) => s.setAttribute('aria-label', TT('slide_of', { n: i + 1, t: slides.length })));
  dots.innerHTML = slides.map((_, i) => `<button aria-label="${TT('slide_n', { n: i + 1 })}"></button>`).join('');
  let cur = 0, timer = null, paused = false;
  const go = i => { cur = (i + slides.length) % slides.length; track.scrollTo({ left: slides[cur].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' }); };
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
  /* always open on the first slide, and stay lined up when the width changes */
  const align = i => { cur = i; track.style.scrollBehavior = 'auto'; track.scrollLeft = slides[i].offsetLeft - slides[0].offsetLeft; track.style.scrollBehavior = ''; mark(); };
  align(0); requestAnimationFrame(() => align(0)); addEventListener('load', () => align(0), { once: true });
  let tw = track.clientWidth; addEventListener('resize', () => { if (track.clientWidth !== tw) { tw = track.clientWidth; align(cur); } });
  mark(); restart();
}

/* shop: filters + grid */
const shopGrid = $('#shopGrid');
if (shopGrid) {
  const cats = C.categories || [];
  /* personalised gifts show here too; their button opens the gifts page, where the name is written */
  const giftItems = giftDefs.map(g => ({ gift: g, cats: g.categories || ['Gifts'] }));
  const inCat = (x, c) => x.gift ? x.cats.includes(c) : x.category === c;
  const shopItems = [...giftItems, ...newestFirst()];
  const giftCard = g => {
    const n = (lang === 'ar' && g.name_ar) || g.name;
    return `<article class="card${g.soldOut ? ' sold' : ''}">
    <a class="ph" href="gifts.html" aria-label="${esc(TT('view', { name: n }))}">${g.photo ? `<img src="${esc(g.photo)}" alt="${esc(n)}" loading="lazy">` : ''}</a>${g.soldOut ? `<span class="stamp">${T('sold_out')}</span>` : ''}
    <h3><a href="gifts.html">${esc(n)}</a></h3><p class="spec" dir="auto">${T('gift_spec')}</p>
    <p class="price">${priceHTML(g)}</p>
    ${g.soldOut ? `<a class="btn navy" href="${wa(TT('wa_restock', { name: g.name }))}"${EXT}>${T('ask_restock')}</a>` : `<a class="btn" href="gifts.html#giftGrid">${T('gift_write')}</a>`}</article>`;
  };
  const chips = $('#chips'), empty = $('#shopEmpty'), countEl = $('#shopCount');
  const slug = c => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  let cat = (location.hash || '').slice(1);
  if (!cats.some(c => slug(c) === cat)) cat = '';
  function drawShop() {
    chips.innerHTML = [['', TT('all'), shopItems.length], ...cats.map(c => [slug(c), catName(c), shopItems.filter(x => inCat(x, c)).length])]
      .map(([k, t, n]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === cat}">${esc(t)} <span>${n}</span></button>`).join('');
    const active = cats.find(c => slug(c) === cat), list = shopItems.filter(x => !active || inCat(x, active));
    shopGrid.innerHTML = list.map(x => x.gift ? giftCard(x.gift) : card(x)).join('');
    shopGrid.hidden = !list.length;
    empty.hidden = !!list.length;
    $('#emptyTitle').textContent = TT(shopItems.length ? 'empty_t1' : 'empty_t0');
    $('#emptyText').textContent = TT(shopItems.length ? 'empty_p1' : 'empty_p0');
    countEl.textContent = shopItems.length ? (list.length === 1 ? TT('piece') : TT('pieces', { n: list.length })) : '';
  }
  chips.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat; drawShop();
    try { history.replaceState(null, '', cat ? '#' + cat : location.pathname); } catch {}
  });
  drawShop();
}

/* product page: gallery + details */
const pv = $('#productView');
if (pv) {
  const p = byId(new URLSearchParams(location.search).get('id') || '');
  if (!p) {
    pv.innerHTML = `<div class="shopempty">${pic('otto-magnifier', 'otto_magnifier_alt', 582, 600)}
      <div><h1 class="h2">${T('no_product')}</h1><p>${T('no_product_p')}</p><div class="ctas2"><a class="btn" href="shop.html">${T('back_shop')}</a></div></div></div>`;
  } else {
    document.title = `${pName(p)} | FORMEK`;
    const sold = !canBuy(p);
    const imgs = p.images;
    pv.innerHTML = `<div class="pdetail">
      <div class="gallery">
        <div class="gmain">${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}${imgs[0] ? `<img id="gMain" src="${esc(imgs[0])}" alt="${esc(pName(p))}">` : ''}${sold ? `<span class="stamp">${T('sold_out')}</span>` : ''}</div>
        ${imgs.length > 1 ? `<div class="thumbs" role="group" aria-label="${esc(pName(p))}">${imgs.map((src, i) => `<button class="thumb" data-img="${i}" aria-pressed="${i === 0}" aria-label="${TT('photo_n', { n: i + 1 })}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      <div class="pinfo">
        ${p.category ? `<p class="kicker">${esc(catName(p.category))}</p>` : ''}
        <h1>${esc(pName(p))}</h1>
        <p class="pprice">${priceHTML(p)}</p>
        ${pDesc(p) ? `<p class="pdesc" dir="auto">${esc(pDesc(p))}</p>` : ''}
        <dl class="specs">${p.size ? `<div><dt>${T('size')}</dt><dd dir="ltr">${esc(p.size)}</dd></div>` : ''}${p.category ? `<div><dt>${T('category')}</dt><dd>${esc(catName(p.category))}</dd></div>` : ''}</dl>
        ${sold ? `<a class="btn navy full" href="${wa(TT('wa_restock', { name: enName(p) }))}"${EXT}>${T('ask_restock')}</a>` : `<button class="btn full" data-add="${esc(p.id)}">${T('add_cart')}</button>`}
        <p class="pick">${T('pickup')}</p>
      </div></div>`;
    pv.addEventListener('click', e => {
      const b = e.target.closest('[data-img]'); if (!b) return;
      $('#gMain').src = imgs[+b.dataset.img];
      pv.querySelectorAll('.thumb').forEach(t => t.setAttribute('aria-pressed', t === b));
    });
  }
}

/* print page: FAQ (answers come from js/config.js) */
const faqList = $('#faqList');
if (faqList && (C.faq || []).length) {
  faqList.closest('section').hidden = false;
  faqList.innerHTML = (C.faq || []).map(f => {
    const q = (lang === 'ar' && f.q_ar) || f.q_en, a = (lang === 'ar' && f.a_ar) || f.a_en;
    return `<details class="faq"><summary>${esc(q)}</summary><p${/^\s*\[/.test(a || '') ? ' class="todo"' : ''}>${esc(a || '')}</p></details>`;
  }).join('');
}

/* ---------- cart (saved in this browser) ---------- */
const KEY = 'formek-cart-v1';
let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
for (const id in cart) if (!canBuy(byId(id))) delete cart[id];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
const lines = () => Object.entries(cart).map(([id, q]) => ({ p: byId(id), q })).filter(l => l.p);
const count = () => lines().reduce((s, l) => s + l.q, 0);
const total = () => lines().reduce((s, l) => s + l.q * priceNow(l.p), 0);
const toast = (html, otto, ms = 1800) => {
  const t = $('#toast'); $('#toastTxt').innerHTML = html; $('#toastImg').hidden = !otto;
  t.classList.toggle('otto', !!otto); t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), ms);
};

function add(id) {
  const p = byId(id); if (!canBuy(p)) return;
  const q = cart[id] || 0;
  if (q >= C.maxQty) { openCart(); return; }
  cart[id] = q + 1; save(); render(); toast(T('noted'), true, 2500);
}
window.FORMEK_GIFTS = { priceHTML, addName: (g, name) => { const n = cleanName(name, g.maxLetters); if (!n) return false; add(`${g.id}::${n}`); return true; } };
function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, C.maxQty); save(); render(); }

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim'), body = $('#dbody'), foot = $('#dfoot');
let view = 'cart', lastFocus = null;
function openCart() { lastFocus = document.activeElement; view = 'cart'; render(); drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; lock(true); $('#closeCart').focus(); }
function closeCart() { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lock(false); lastFocus && lastFocus.focus(); }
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
      <h3>${T('cart_empty')}</h3><p>${T(products.length ? 'cart_empty_p' : 'cart_empty_p0')}</p>
      <a class="btn" href="shop.html">${T('go_shop')}</a></div>`;
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = ls.map(({ p, q }) => `<div class="cline">
    <div class="th">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="">` : ''}</div>
    <div><h3${p.custom ? ' style="text-transform:none"' : ''}>${esc(pName(p))}</h3><p class="lp">${priceHTML(p)}</p>
      <div class="qty"><button data-dec="${esc(p.id)}" aria-label="${esc(TT('less'))} ${esc(pName(p))}">−</button><span>${q}</span>
      <button data-inc="${esc(p.id)}" aria-label="${esc(TT('more'))} ${esc(pName(p))}" ${q >= C.maxQty ? 'disabled' : ''}>+</button></div>
      ${q >= C.maxQty ? `<p class="maxnote">${T('need_more')} <a href="${wa(TT('wa_max', { n: C.maxQty, name: enName(p) }))}"${EXT}>${T('msg_us_wa')}</a></p>` : ''}
      <button class="rm" data-rm="${esc(p.id)}">${T('remove')}</button></div>
    <span class="lt">${egp(q * priceNow(p))}</span></div>`).join('');
  foot.innerHTML = `<div class="total"><span>${T('total')}</span><b>${egp(total())}</b></div>
    <p class="pick">${T('pickup')} · ${T('no_delivery')}</p>
    <button class="btn full" id="toCheckout">${T('checkout')}</button>`;
}

function renderCheckout() {
  const ls = lines();
  if (!ls.length) { view = 'cart'; return render(); }
  body.innerHTML = `<form class="form" id="coForm" novalidate>
    <h3>${T('almost')}</h3><p class="pick" style="margin-top:6px">${T('almost_p')}</p>
    <label for="cName">${T('your_name')}</label><input id="cName" name="name" autocomplete="name" maxlength="60" required value="${esc(savedName())}">
    <p class="err" id="eName"></p>
    <div class="hp" aria-hidden="true"><label for="cWeb">Website</label><input id="cWeb" name="website" tabindex="-1" autocomplete="off"></div>
    <div class="summary">${ls.map(({ p, q }) => `<div><span>${esc(pName(p))} × ${q}</span><span>${egp(q * priceNow(p))}</span></div>`).join('')}
      <div style="font-weight:900;border-top:2px solid #d8d6d7;margin-top:6px;padding-top:8px"><span>${T('total')}</span><span>${egp(total())}</span></div></div>
    <button type="button" class="back" id="backCart">${T('back_cart')}</button></form>`;
  foot.innerHTML = `<p class="pick">${T('pickup')}</p><button class="btn full" id="confirm" type="submit" form="coForm">${T('confirm')}</button>`;
}

/* ---------- order ---------- */
function message(name, orderNo, saved) {
  const items = lines().map(({ p, q }) => `• ${enName(p)} × ${q} — ${egp(q * priceNow(p))}`).join('\n');
  return [TT('wa_order'), '',
    orderNo ? `${TT('order')}: ${orderNo}` : (saved === false ? TT('wa_not_saved') : null),
    `${TT('wa_name')}: ${name}`, '', items, '', lines().some(l => offPct(l.p)) ? TT('wa_sale') : null, `${TT('total')}: ${egp(total())}`, TT('pickup')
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
  const f = e.target, name = f.name.value.trim(), hp = f.website.value;
  $('#eName').textContent = name.length < 2 ? TT('err_name') : '';
  if (name.length < 2 || hp) return;
  try { localStorage.setItem(NAMEKEY, name); } catch {}
  const btn = $('#confirm'); btn.disabled = true; btn.textContent = TT('saving');
  const res = await saveOrder({ name, website: hp, items: lines().map(({ p, q }) => ({ id: p.id, qty: q })) });
  const url = wa(message(name, res.orderNo, res.skipped ? undefined : !res.failed));
  if (framed) return showDone(url, res.orderNo);     /* preview inside Claude: the link must be tapped */
  cart = {}; save();
  window.location.href = url;                       /* live site: same tab, works on iPhone Safari */
}
function showDone(url, orderNo) {
  body.innerHTML = `<div class="done"><img class="sticker" src="assets/stickers/blobby_dm_to_order.webp" alt="" width="478" height="640">
    <h3>${orderNo ? `${T('order')} ${esc(orderNo)}` : T('order_ready')}</h3><p>${T('order_ready_p')}</p>
    <a class="btn full" id="goWa" data-direct href="${url}"${EXT}>${T('open_wa')}</a></div>`;
  foot.innerHTML = `<p class="pick">${T('pickup')}</p>`;
  $('#goWa').addEventListener('click', () => { cart = {}; save(); $('#cartCount').textContent = 0; });
}

/* ---------- name step before any WhatsApp chat ---------- */
const wam = $('#wam'), wamForm = $('#wamForm'), wamGo = $('#wamGo');
let pendingText = '', wamFocus = null;
const goBtn = `<button class="btn full" type="submit">${T('wam_go')}</button>`;
function askName(text) {
  pendingText = text; wamFocus = document.activeElement;
  wamForm.name.value = savedName(); $('#wamErr').textContent = ''; wamGo.innerHTML = goBtn;
  wam.hidden = false; lock(true); setTimeout(() => wamForm.name.focus(), 30);
}
function closeName() { wam.hidden = true; lock(false); wamFocus && wamFocus.focus(); }
$('#wamX').addEventListener('click', closeName);
wam.addEventListener('click', e => { if (e.target === wam) closeName(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !wam.hidden) closeName(); });
wamForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = wamForm.name.value.trim().replace(/\s+/g, ' ');
  if (wamForm.website.value) return;
  if (name.length < 2) { $('#wamErr').textContent = TT('err_name'); return; }
  try { localStorage.setItem(NAMEKEY, name); } catch {}
  const hi = ['Hi FORMEK! 🧡', 'أهلاً FORMEK\u200F! 🧡', 'أهلاً FORMEK! 🧡'].find(h => pendingText.startsWith(h));
  const me = TT('wa_this_is', { name });
  const t = hi ? pendingText.replace(hi, `${hi} ${me}`) : `${TT('wa_hi')} ${me}\n\n${pendingText}`;
  const url = wa(t);
  if (!framed) { window.location.href = url; return; }      /* live site: straight to WhatsApp */
  wamGo.innerHTML = `<a class="btn full" data-direct href="${url}"${EXT}>${T('open_wa')}</a>`;   /* preview: tap to open */
  wamGo.querySelector('a').focus();
});
document.addEventListener('click', e => {
  const l = e.target.closest('a[href^="https://wa.me/"]');
  if (!l || l.hasAttribute('data-direct')) return;
  e.preventDefault();
  let text = ''; try { text = new URL(l.href).searchParams.get('text') || ''; } catch {}
  askName(text || TT('wa_hi'));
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

/* ---------- floating WhatsApp button: steps aside so it never covers a button or link ----------
   On phones it also slides away while scrolling down and near the end of the page. */
{
  const fab = $('#fab'), btn = fab.querySelector('.fabbtn'); let lastY = scrollY, tick = false, down = false;
  const TAP = 'a,button,input,textarea,select,label,summary,.btn';
  const coversTap = () => {
    /* where the button sits when shown (bottom-right, 16px in), even while it is slid away */
    const w = btn.offsetWidth, h = btn.offsetHeight, r = { left: document.documentElement.clientWidth - 16 - w, top: innerHeight - 16 - h, width: w, height: h };
    for (const [fx, fy] of [[.15,.15],[.5,.05],[.85,.15],[.05,.5],[.5,.5],[.95,.5],[.15,.85],[.5,.95],[.85,.85]]) {
      const under = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy).find(el => !fab.contains(el));
      if (under && under.closest(TAP)) return true;
    }
    return false;
  };
  const update = () => {
    const y = scrollY, nearEnd = y + innerHeight > document.documentElement.scrollHeight - 140;
    if (Math.abs(y - lastY) > 4) { down = y > lastY && y > 200; lastY = y; }
    const phone = innerWidth <= 760;
    fab.classList.toggle('away', (phone && (down || nearEnd)) || coversTap());
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  addEventListener('load', update);
  setTimeout(update, 600);
}

/* ---------- stickers pop in on scroll ---------- */
const pops = document.querySelectorAll('.pop');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .2 });
  pops.forEach(el => io.observe(el));
} else pops.forEach(el => el.classList.add('in'));

render();
}
