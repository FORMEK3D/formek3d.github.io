/* FORMEK owner page: add, edit, hide or delete products and publish them to the site.
   It talks straight to GitHub with the owner's own key. The key stays in this browser only;
   it is never written to the site and never sent anywhere except api.github.com. */
(() => {
if (window.self !== window.top) { document.body.textContent = ''; return; }
const REPO = 'FORMEK3D/formek3d.github.io', BRANCH = 'main', FILE = 'js/products.js', API = 'https://api.github.com';
const KEY = 'formek-owner-key', S0 = '/*DATA-START*/', S1 = '/*DATA-END*/', MAXP = 6;
const CATS = { 'Keychains': 'ميداليات', 'Gifts': 'هدايا', 'Figures': 'مجسمات', 'Desk & Home': 'مكتب وبيت' };
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || ''; } catch { return ''; } },
  set(v, keep) { try { (keep ? localStorage : sessionStorage).setItem(KEY, v); } catch {} },
  clear() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch {} } };
/* arriving from the QR code: take the key out of the address at once, before anything else runs */
const handed = (location.hash.match(/^#k=(github_pat_[A-Za-z0-9_]{80,})$/) || [])[1];
if (location.hash) history.replaceState(null, '', location.pathname);
if (handed) { store.clear(); store.set(handed, true); }
let token = handed || store.get(), data = null, draft = null, dirty = false;
const fresh = {}; /* photos just published: shown from the phone until the site catches up */

/* ---------- GitHub ---------- */
class Fail extends Error {}
async function gh(path, opt = {}) {
  let r;
  try {
    r = await fetch(API + path, { method: opt.method || 'GET', cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` }, body: opt.body ? JSON.stringify(opt.body) : undefined });
  } catch { throw new Fail('مفيش اتصال. اتأكد من الإنترنت وجرّب تاني، اللي كتبته لسه موجود.'); }
  if (r.ok) return r.json();
  const e = new Fail(r.status === 401 ? 'المفتاح مش شغال أو مدته خلصت. اعمل مفتاح جديد وادخل بيه.'
    : r.status === 403 || r.status === 404 ? 'المفتاح مش مسموحله يعدّل الموقع. اتأكد إنك عملته من حساب FORMEK3D، واخترت formek3d.github.io، وContents على Read and write.'
    : 'جيتهاب رفض الطلب دلوقتي. استنى دقيقة وجرّب تاني.');
  e.status = r.status; throw e;
}
const R = `/repos/${REPO}`;
const fromB64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
const parse = src => {
  const a = src.indexOf(S0), b = src.lastIndexOf(S1);
  if (a < 0 || b < a) throw new Fail('ملف المنتجات شكله اتغيّر. كلّم Claude يصلّحه.');
  const d = JSON.parse(src.slice(a + S0.length, b));
  return { d: { products: d.products || [], gifts: d.gifts || [], offers: d.offers || [] }, write: n => src.slice(0, a + S0.length) + JSON.stringify(n, null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + src.slice(b) };
};
async function readAt(sha) { const f = await gh(`${R}/contents/${FILE}?ref=${sha}`); return parse(fromB64(f.content)); }
async function load() { const ref = await gh(`${R}/git/ref/heads/${BRANCH}`); data = (await readAt(ref.object.sha)).d; }
/* one commit with the photos and the list; the change is applied on the newest list, never on an old copy */
async function publish(message, change, photos = [], retry = true) {
  const blobs = [];
  for (const p of photos) blobs.push({ path: p.path, mode: '100644', type: 'blob', sha: (p.sha ||= (await gh(`${R}/git/blobs`, { method: 'POST', body: { content: p.b64, encoding: 'base64' } })).sha) });
  const head = (await gh(`${R}/git/ref/heads/${BRANCH}`)).object.sha, file = await readAt(head), next = file.d;
  change(next);
  const base = (await gh(`${R}/git/commits/${head}`)).tree.sha;
  const tree = await gh(`${R}/git/trees`, { method: 'POST', body: { base_tree: base, tree: [...blobs, { path: FILE, mode: '100644', type: 'blob', content: file.write(next) }] } });
  const c = await gh(`${R}/git/commits`, { method: 'POST', body: { message, tree: tree.sha, parents: [head] } });
  try { await gh(`${R}/git/refs/heads/${BRANCH}`, { method: 'PATCH', body: { sha: c.sha } }); }
  catch (e) { if (retry && (e.status === 422 || e.status === 409)) return publish(message, change, photos, false); throw e; }
  data = next;
}

/* ---------- photos: straightened, resized and compressed on the phone ---------- */
const readB64 = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(b); });
async function shrink(file) {
  const url = URL.createObjectURL(file), im = new Image();
  try { im.src = url; await im.decode(); } catch { throw new Fail('الصورة دي مش بتفتح هنا. جرّب صورة JPG أو PNG، أو سكرين شوت ليها.'); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  const k = Math.min(1, 1080 / im.naturalWidth, 1350 / im.naturalHeight), c = document.createElement('canvas');
  c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
  let b = await new Promise(r => c.toBlob(r, 'image/webp', .86));
  if (!b || b.type !== 'image/webp') { x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#ECEAEB'; x.fillRect(0, 0, c.width, c.height); b = await new Promise(r => c.toBlob(r, 'image/jpeg', .87)); }
  return { url: URL.createObjectURL(b), b64: await readB64(b), ext: b.type === 'image/webp' ? 'webp' : 'jpg' };
}

/* ---------- one shape for both kinds ---------- */
const fromP = p => ({ kind: 'products', id: p.id, en: p.name_en || p.name || '', ar: p.name_ar || '', price: p.price, size: p.size || '', cat: p.category || 'Keychains', badge: p.badge || '', imgs: [].concat(p.images || []).filter(Boolean).map(path => ({ path })), den: p.description_en || '', dar: p.description_ar || '', state: p.hidden ? 'hidden' : p.soldOut ? 'sold' : 'on', max: 12, src: p });
const fromG = g => ({ kind: 'gifts', id: g.id, en: g.name || '', ar: g.name_ar || '', price: g.price, size: '', cat: (g.categories || []).find(c => c !== 'Gifts') || 'Gifts', badge: '', imgs: g.photo ? [{ path: g.photo }] : [], den: g.desc || '', dar: g.desc_ar || '', state: g.hidden ? 'hidden' : g.soldOut ? 'sold' : 'on', max: g.maxLetters || 12, src: g });
const blank = () => ({ kind: 'products', id: '', en: '', ar: '', price: '', size: '', cat: 'Keychains', badge: '', imgs: [], den: '', dar: '', state: 'on', max: 12, src: {} });
function toRow(d) {
  const paths = d.imgs.map(i => i.path), flag = { soldOut: d.state === 'sold' || undefined, hidden: d.state === 'hidden' || undefined };
  return d.kind === 'gifts'
    ? { ...d.src, id: d.id, name: d.en, name_ar: d.ar || d.en, desc: d.den || undefined, desc_ar: d.dar || d.den || undefined, price: d.price, maxLetters: d.max, categories: [...new Set(['Gifts', d.cat])], photo: paths[0], ...flag }
    : { ...d.src, id: d.id, name_en: d.en, name_ar: d.ar || d.en, price: d.price, size: d.size || undefined, category: d.cat, badge: d.badge || undefined, images: paths, description_en: d.den || undefined, description_ar: d.dar || d.den || undefined, ...flag };
}
const slug = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'item';
const STATE = { on: 'ظاهر على الموقع', sold: 'خلصان', hidden: 'مخفي' };

/* ---------- screens ---------- */
const toast = (t, ms = 4000) => { const b = $('#toast'); b.textContent = t; b.hidden = false; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, ms); };
const show = html => { app.innerHTML = html; scrollTo(0, 0); $('#signOut').hidden = !token; };

function signIn(msg = '') {
  const url = 'https://github.com/settings/personal-access-tokens/new?' + new URLSearchParams({ name: 'FORMEK products', description: 'FORMEK owner page', expires_in: '365', contents: 'write' });
  show(`<h1>منتجات FORMEK</h1><p class="note">أول مرة بس: اعمل مفتاح يخلّي الصفحة دي تعدّل موقعك.</p>
  <ol class="steps">
    <li><a class="link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">افتح صفحة المفتاح على GitHub</a> وادخل بحساب <b dir="ltr">FORMEK3D</b>.</li>
    <li>عند <b dir="ltr">Repository access</b> اختار <b dir="ltr">Only select repositories</b>، ومنها <b dir="ltr">formek3d.github.io</b>.</li>
    <li>اتأكد إن <b dir="ltr">Contents</b> مكتوب جنبها <b dir="ltr">Read and write</b>.</li>
    <li>دوس <b dir="ltr">Generate token</b>، وانسخ المفتاح والصقه هنا.</li>
  </ol>
  <form id="in" novalidate><div class="f"><label for="tk">المفتاح</label><input id="tk" type="password" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="الصق المفتاح هنا"><button type="button" class="link" id="see" aria-pressed="false">اظهر اللي لصقته</button><p class="err" id="tkE" role="alert">${esc(msg)}</p></div>
  <div class="f"><label class="check"><input type="checkbox" id="keep" checked><span>افتكرني على الجهاز ده</span></label></div>
  <div class="f"><button class="btn" type="submit">دخول</button></div></form>
  <p class="box">المفتاح ده زي الباسورد. متبعتوش لحد ولا في أي شات. بيفضل على جهازك بس، ومتستخدمش "افتكرني" على جهاز مش بتاعك.</p>`);
  $('#tk').addEventListener('focus', e => e.target.select());
  /* a whole key was pasted: clear the old message and sign in without another tap */
  $('#tk').addEventListener('input', e => { $('#tkE').textContent = ''; if (/github_pat_[A-Za-z0-9_]{80,}/.test(e.target.value.replace(/[^A-Za-z0-9_]/g, '')) && !$('#in .btn').disabled) $('#in').requestSubmit(); });
  $('#see').addEventListener('click', e => { const t = $('#tk'), on = t.type === 'password'; t.type = on ? 'text' : 'password'; e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'اخفيه' : 'اظهر اللي لصقته'; });
  $('#in').addEventListener('submit', async e => {
    e.preventDefault(); const raw = $('#tk').value.replace(/[^A-Za-z0-9_]/g, ''), keep = $('#keep').checked, b = $('#in .btn');
    if (!raw) { $('#tkE').textContent = 'الصق المفتاح الأول.'; return; }
    /* two keys pasted one after the other: try each, newest paste first */
    const keys = raw.split(/(?=github_pat_)/).filter(k => k.startsWith('github_pat_')).reverse();
    if (!keys.length) { $('#tkE').textContent = 'اللي اتلصق ده مش المفتاح. دوس "اظهر اللي لصقته": لازم يبدأ بـ github_pat_ (باسورد GitHub مينفعش هنا).'; return; }
    if (keys.every(k => k.length < 80)) { $('#tkE').textContent = 'المفتاح اتنسخ ناقص. ارجع لـ GitHub ودوس علامة النسخ اللي جنبه، والصقه تاني.'; return; }
    b.disabled = true; b.textContent = 'بنتأكد...'; $('#tkE').textContent = '';
    try {
      let bad = null, ok = false;
      for (const k of keys) { token = k; try { await gh(`${R}/git/blobs`, { method: 'POST', body: { content: 'ok', encoding: 'utf-8' } }); ok = true; break; } catch (x) { if (![401, 403, 404].includes(x.status)) throw x; if (!bad || x.status !== 401) bad = x; } }
      if (!ok) throw bad;
      await load(); store.clear(); store.set(token, keep); list();
    }
    catch (x) { token = ''; $('#tkE').textContent = x instanceof Fail ? x.message : 'حصلت مشكلة. جرّب تاني.'; b.disabled = false; b.textContent = 'دخول'; }
  });
}
const tabs = on => `<nav class="tabs" aria-label="الأقسام"><button type="button" id="tP"${on === 'p' ? ' aria-current="page"' : ''}>المنتجات</button><button type="button" id="tO"${on === 'o' ? ' aria-current="page"' : ''}>العروض</button></nav>`;
const wireTabs = () => { $('#tP').addEventListener('click', list); $('#tO').addEventListener('click', offers); };

/* ---------- offers. Times are typed and shown in Cairo time, whatever the phone is set to ---------- */
const cairo = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(t)).map(x => [x.type, x.value])); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`; };
const toUTC = v => { const g = Date.parse(v + 'Z'); if (!g) return NaN; let t = g; for (let i = 0; i < 2; i++) t = g - (Date.parse(cairo(t) + 'Z') - t); return t; };
const nice = t => new Date(t).toLocaleString('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true });
const phase = o => Date.now() >= Date.parse(o.ends) ? 'خلص' : Date.now() < Date.parse(o.starts) ? `هيبدأ ${nice(o.starts)}` : `شغال لحد ${nice(o.ends)}`;
const pieces = () => [...data.gifts.map(fromG), ...data.products.map(fromP).reverse()];
function offers() {
  draft = null; dirty = false; const os = [...(data.offers || [])].reverse();
  show(`${tabs('o')}<h1>عروضك</h1><p class="note">${os.length ? 'دوس على أي عرض عشان تعدّله أو توقفه.' : 'مفيش عروض دلوقتي. الأسعار كلها أصلية.'}</p>
  <div class="f"><button class="btn" type="button" id="new">اعمل عرض جديد</button></div>
  <ul class="list">${os.map((o, i) => `<li><button type="button" class="item offer" data-i="${i}"><span class="pct" dir="ltr">-${esc(o.percent)}%</span><span><b dir="auto">${esc(o.name_ar || o.name_en)}</b><small>${esc(phase(o))}، ${o.items === 'all' ? 'كل المنتجات' : (n => n === 1 ? 'منتج واحد' : n === 2 ? 'منتجين' : n < 11 ? `${n} منتجات` : `${n} منتج`)((o.items || []).length)}</small></span><span class="go">تعديل</span></button></li>`).join('')}</ul>`);
  wireTabs();
  $('#new').addEventListener('click', () => editOffer(null));
  $('.list').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) editOffer(os[+b.dataset.i]); });
}
function editOffer(o) {
  dirty = false; const now = Date.now(), all = !o || o.items === 'all', ps = pieces(), d = o || { name_ar: '', name_en: '', percent: '', items: 'all', starts: '', ends: '' };
  const later = o && Date.parse(o.starts) > now;
  show(`<button type="button" class="link" id="back">رجوع للعروض</button><h1>${o ? 'تعديل العرض' : 'عرض جديد'}</h1>
  <form id="of" novalidate>
    <div class="f"><label for="oa">اسم العرض</label><input id="oa" type="text" maxlength="40" autocomplete="off" placeholder="عرض راس السنة" value="${esc(d.name_ar)}"><p class="err" id="eA" role="alert"></p></div>
    <div class="f"><label for="oe">الاسم بالإنجليزي <span class="opt">(اختياري)</span></label><input id="oe" type="text" dir="ltr" maxlength="40" autocomplete="off" placeholder="New Year offer" value="${esc(d.name_en)}"></div>
    <div class="f"><label for="op">الخصم كام في المية</label><input id="op" type="text" inputmode="numeric" dir="ltr" maxlength="2" autocomplete="off" placeholder="20" value="${esc(d.percent)}"><p class="err" id="eC" role="alert"></p></div>
    <div class="f"><span class="lab">على إيه</span><div class="pick"><label><input type="radio" name="on" value="all"${all ? ' checked' : ''}><span>كل المنتجات</span></label><label><input type="radio" name="on" value="some"${all ? '' : ' checked'}><span>منتجات أختارها</span></label></div>
      <div id="its">${ps.map(p => `<label class="check"><input type="checkbox" name="it" value="${esc(p.id)}" data-p="${esc(p.price)}"${!all && o.items.includes(p.id) ? ' checked' : ''}><span><bdi>${esc(p.en)}</bdi> <span class="opt" data-now></span></span></label>`).join('')}</div><p class="err" id="eI" role="alert"></p></div>
    <div class="f"><span class="lab">يبدأ</span><div class="pick"><label><input type="radio" name="wh" value="now"${later ? '' : ' checked'}><span>${o && !later ? 'بدأ خلاص' : 'أول ما أنشره'}</span></label><label><input type="radio" name="wh" value="later"${later ? ' checked' : ''}><span>في معاد تاني</span></label></div>
      <div id="stF"><label class="sr" for="os">معاد البداية</label><input id="os" type="datetime-local" dir="ltr" value="${later ? cairo(o.starts) : ''}"><p class="err" id="eB" role="alert"></p></div></div>
    <div class="f"><label for="oz">يخلص امتى <span class="opt">(بتوقيت القاهرة)</span></label><input id="oz" type="datetime-local" dir="ltr" value="${o ? cairo(o.ends) : ''}"><p class="hint">العرض بيقف لوحده في المعاد ده، والأسعار ترجع زي ما كانت.</p><p class="err" id="eZ" role="alert"></p></div>
    <div class="bar"><p class="err" id="eS" role="alert"></p><button class="btn" type="submit" id="save">${o ? 'انشر التعديل' : 'انشر العرض'}</button></div>
  </form>
  ${o ? `<button type="button" class="link" id="del">وقّف العرض وامسحه</button><div id="delBox" hidden><p class="box">الأسعار هترجع أصلية لكل المنتجات اللي فيه.</p><div class="two f"><button type="button" class="btn red" id="delY">امسحه</button><button type="button" class="btn ghost" id="delN">سيبه</button></div></div>` : ''}`);
  const f = $('#of'), val = id => $('#' + id).value.trim().replace(/\s+/g, ' '), pct = () => Number(val('op').replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
  const sync = () => {
    $('#its').hidden = f.on.value === 'all'; $('#stF').hidden = f.wh.value === 'now'; const n = pct();
    f.querySelectorAll('[name=it]').forEach(x => { const p = +x.dataset.p; x.parentNode.querySelector('[data-now]').textContent = n > 0 && n < 100 ? `(من ${p} لـ ${Math.round(p * (100 - n) / 100)} جنيه)` : `(${p} جنيه)`; });
  };
  sync(); f.addEventListener('input', e => { dirty = true; sync(); if (e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', false); const m = e.target.parentNode.querySelector('.err'); if (m) m.textContent = ''; } if (['it', 'on'].includes(e.target.name)) $('#eI').textContent = ''; });
  let sure = false;
  $('#back').addEventListener('click', e => { if (dirty && !sure) { sure = true; e.target.textContent = 'فيه تعديلات متنشرتش. دوس تاني عشان تخرج من غيرها'; return; } offers(); });
  const busy = (on, t) => { app.querySelectorAll('button,input').forEach(x => x.disabled = on); if (t) $('#save').textContent = t; };
  const fail = x => { $('#eS').textContent = x instanceof Fail ? x.message : 'محصلش نشر. جرّب تاني، اللي كتبته لسه موجود.'; };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const items = f.on.value === 'all' ? 'all' : [...f.querySelectorAll('[name=it]:checked')].map(x => x.value), later2 = f.wh.value === 'later';
    const starts = later2 ? toUTC($('#os').value) : (o && !later ? Date.parse(o.starts) : Date.now()), ends = toUTC($('#oz').value), n = pct();
    const bad = [['eA', 'oa', !val('oa') && 'اكتب اسم للعرض، زي "عرض راس السنة".'], ['eC', 'op', !(Number.isInteger(n) && n > 0 && n < 91) && 'اكتب رقم من 1 لـ 90.'], ['eI', null, items !== 'all' && !items.length && 'اختار منتج واحد على الأقل.'],
      ['eB', 'os', later2 && !(starts > Date.now()) && 'اختار معاد لسه مجاش.'], ['eZ', 'oz', !(ends > Date.now()) ? 'اختار معاد لسه مجاش.' : ends <= starts && 'معاد النهاية لازم يكون بعد البداية.']];
    let first = null;
    for (const [er, inp, m] of bad) { $('#' + er).textContent = m || ''; if (inp) $('#' + inp).setAttribute('aria-invalid', !!m); if (m && !first) first = $('#' + (inp || er)); }
    if (first) { first.scrollIntoView({ block: 'center' }); if (inpFocus(first)) first.focus({ preventScroll: true }); return; }
    const row = { id: o ? o.id : 'offer-' + Date.now().toString(36), name_ar: val('oa'), name_en: val('oe') || val('oa'), percent: n, items, starts: new Date(starts).toISOString(), ends: new Date(ends).toISOString() }, label = $('#save').textContent;
    busy(true, 'بننشر، متقفلش الصفحة...'); $('#eS').textContent = '';
    try {
      await publish('Owner: update offers', allD => { const k = allD.offers.findIndex(x => x.id === row.id); if (k < 0) allD.offers.push(row); else allD.offers[k] = row; });
      offers(); toast('العرض اتنشر. هيظهر على الموقع خلال دقيقتين، وممكن ياخد لحد 10 دقايق.', 9000);
    } catch (x) { busy(false, label); fail(x); }
  });
  if (o) {
    $('#del').addEventListener('click', () => { $('#delBox').hidden = false; $('#delN').focus(); });
    $('#delN').addEventListener('click', () => { $('#delBox').hidden = true; $('#del').focus(); });
    $('#delY').addEventListener('click', async () => {
      busy(true); $('#delY').textContent = 'بنمسح...';
      try { await publish('Owner: remove offer', allD => { allD.offers = allD.offers.filter(x => x.id !== o.id); }); offers(); toast('العرض وقف. الأسعار هترجع أصلية خلال دقايق.', 7000); }
      catch (x) { busy(false); $('#delY').textContent = 'امسحه'; fail(x); }
    });
  }
}
const inpFocus = x => x.matches('input');
function list() {
  draft = null; dirty = false;
  const items = pieces();
  show(`${tabs('p')}<h1>منتجاتك</h1><p class="note">${items.length ? 'دوس على أي منتج عشان تعدّله.' : 'لسه مفيش منتجات. ضيف أول واحد.'}</p>
  <div class="f"><button class="btn" type="button" id="new">ضيف منتج جديد</button></div>
  <ul class="list">${items.map((d, i) => `<li><button type="button" class="item${d.state === 'on' ? '' : ' off'}" data-i="${i}">${d.imgs[0] ? `<img src="${esc(fresh[d.imgs[0].path] || d.imgs[0].path)}" alt="">` : '<i></i>'}<span><b dir="auto">${esc(d.en)}</b><small>${esc(d.price)} جنيه، ${STATE[d.state]}${d.kind === 'gifts' ? '، بالاسم' : ''}</small></span><span class="go">تعديل</span></button></li>`).join('')}</ul>
  <div class="f"><a class="link" href="shop.html" target="_blank" rel="noopener">شوف المتجر</a></div>
  <div class="f" id="phone"><button type="button" class="btn ghost" id="qrB">افتحها على الموبايل</button><div id="qrBox" class="box" hidden></div></div>`);
  let qrT; const qrOff = () => { clearTimeout(qrT); const b = $('#qrBox'); if (b) { b.hidden = true; b.innerHTML = ''; $('#qrB').textContent = 'افتحها على الموبايل'; } };
  $('#qrB').addEventListener('click', () => {
    const b = $('#qrBox'); if (!b.hidden) return qrOff();
    const q = qrcode(0, 'M'); q.addData(location.origin + location.pathname + '#k=' + token); q.make();
    b.innerHTML = `<div class="qr">${q.createSvgTag({ cellSize: 4, margin: 16, scalable: true })}</div><p>افتح كاميرا الموبايل، وجّهها على المربع، ودوس على اللينك اللي هيظهر. هتدخل لوحدك.</p><p class="note">المربع ده فيه مفتاحك، فمتصوّروش ولا تبعته لحد. هيختفي بعد دقيقتين.</p>`;
    b.hidden = false; $('#qrB').textContent = 'اخفي المربع'; b.scrollIntoView({ block: 'center' }); qrT = setTimeout(qrOff, 120000);
  });
  app.querySelectorAll('.item img').forEach(im => im.addEventListener('error', () => { im.style.visibility = 'hidden'; }, { once: true }));
  wireTabs();
  $('#new').addEventListener('click', () => edit(blank()));
  $('.list').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) edit(items[+b.dataset.i]); });
}
function edit(d) {
  draft = d; dirty = false; const old = !!d.id;
  show(`<button type="button" class="link" id="back">رجوع للمنتجات</button><h1>${old ? 'تعديل المنتج' : 'منتج جديد'}</h1>
  <form id="ed" novalidate>
    <div class="f"><span class="lab">الصور</span><div class="photos" id="ph"></div><p class="hint" id="phH"></p><p class="err" id="eP" role="alert"></p></div>
    <div class="f"><label for="en">الاسم بالإنجليزي</label><input id="en" type="text" dir="ltr" maxlength="50" autocomplete="off" value="${esc(d.en)}"><p class="err" id="eN" role="alert"></p></div>
    <div class="f"><label for="ar">الاسم بالعربي <span class="opt">(لو سبته فاضي هيظهر الإنجليزي)</span></label><input id="ar" type="text" maxlength="50" autocomplete="off" value="${esc(d.ar)}"></div>
    <div class="f"><label for="pr">السعر بالجنيه</label><input id="pr" type="text" inputmode="numeric" dir="ltr" maxlength="6" autocomplete="off" value="${esc(d.price)}"><p class="err" id="eR" role="alert"></p></div>
    <div class="f"><label class="check"><input type="checkbox" id="named"${d.kind === 'gifts' ? ' checked' : ''}${old ? ' disabled' : ''}><span>الزبون يكتب اسمه عليه${old ? ' <span class="opt">(بيتحدد وقت الإضافة بس)</span>' : ''}</span></label></div>
    <div class="f" id="mxF"><label for="mx">أقصى عدد حروف للاسم</label><input id="mx" type="text" inputmode="numeric" dir="ltr" maxlength="2" value="${esc(d.max)}"><p class="err" id="eM" role="alert"></p></div>
    <div class="f"><span class="lab">القسم</span><div class="pick">${Object.entries(CATS).map(([k, t]) => `<label><input type="radio" name="cat" value="${esc(k)}"${k === d.cat ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>
    <div class="two" id="szF"><div class="f"><label for="sz">المقاس <span class="opt">(اختياري)</span></label><input id="sz" type="text" dir="ltr" maxlength="20" placeholder="6 cm" value="${esc(d.size)}"></div>
    <div class="f"><label for="bd">شريط على الصورة <span class="opt">(اختياري)</span></label><input id="bd" type="text" dir="ltr" maxlength="20" placeholder="NEW" value="${esc(d.badge)}"></div></div>
    <div class="f"><label for="da">الوصف بالعربي <span class="opt">(اختياري)</span></label><textarea id="da" maxlength="400">${esc(d.dar)}</textarea></div>
    <div class="f"><label for="de">الوصف بالإنجليزي <span class="opt">(اختياري)</span></label><textarea id="de" dir="ltr" maxlength="400">${esc(d.den)}</textarea></div>
    <div class="f"><span class="lab">الحالة</span><div class="pick">${Object.entries({ on: 'ظاهر', sold: 'خلصان', hidden: 'مخفي' }).map(([k, t]) => `<label><input type="radio" name="st" value="${k}"${k === d.state ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>
    <div class="bar"><p class="err" id="eS" role="alert"></p><button class="btn" type="submit" id="save">${old ? 'انشر التعديل' : 'انشر المنتج'}</button></div>
  </form>
  ${old ? `<button type="button" class="link" id="del">امسح المنتج</button><div id="delBox" hidden><p class="box">هيتشال من الموقع نهائي. لو عايز ترجّعه بعدين، اختار "مخفي" بدل المسح.</p><div class="two f"><button type="button" class="btn red" id="delY">امسحه</button><button type="button" class="btn ghost" id="delN">سيبه</button></div></div>` : ''}`);
  const f = $('#ed'), limit = () => $('#named').checked ? 1 : MAXP;
  const photos = () => {
    const n = $('#named').checked; $('#mxF').hidden = !n; $('#szF').hidden = n;
    $('#ph').innerHTML = d.imgs.map((p, i) => `<div class="photo"><img src="${esc(p.url || fresh[p.path] || p.path)}" alt="صورة ${i + 1}">${i ? '' : '<em>الأساسية</em>'}<button type="button" data-x="${i}">شيل</button></div>`).join('') + (d.imgs.length < limit() ? `<label class="addp"><span id="adT">${d.imgs.length ? 'ضيف صورة' : 'اختار صورة'}</span><input type="file" accept="image/*"${limit() > 1 ? ' multiple' : ''} aria-label="ضيف صورة"></label>` : '');
    $('#phH').textContent = n ? 'صورة واحدة بالطول، مقاس 4:5 أحسن حاجة.' : `لحد ${MAXP} صور بالطول، مقاس 4:5 أحسن حاجة. أول صورة هي اللي بتظهر في المتجر.`;
  };
  photos();
  f.addEventListener('input', e => { dirty = true; if (e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', false); const m = e.target.closest('.f').querySelector('.err'); if (m) m.textContent = ''; } });
  $('#named').addEventListener('change', () => { if ($('#named').checked) d.imgs = d.imgs.slice(0, 1); photos(); });
  $('#ph').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { d.imgs.splice(+b.dataset.x, 1); dirty = true; photos(); } });
  $('#ph').addEventListener('change', async e => {
    const fs = [...e.target.files].slice(0, limit() - d.imgs.length); if (!fs.length) return;
    $('#eP').textContent = ''; $('#adT').textContent = 'بنجهّزها...';
    for (const x of fs) try { d.imgs.push(await shrink(x)); dirty = true; } catch (er) { $('#eP').textContent = er instanceof Fail ? er.message : 'الصورة مدخلتش. جرّب صورة تانية.'; }
    photos();
  });
  let sure = false;
  $('#back').addEventListener('click', e => { if (dirty && !sure) { sure = true; e.target.textContent = 'فيه تعديلات متنشرتش. دوس تاني عشان تخرج من غيرها'; return; } list(); });
  const busy = (on, t) => { app.querySelectorAll('button,input,textarea').forEach(x => { if (x.id !== 'named' || !old) x.disabled = on; }); if (t) $('#save').textContent = t; };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const val = id => $('#' + id).value.trim().replace(/[ \t]+/g, ' '), num = id => Number(val(id).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
    const n = { ...d, kind: $('#named').checked ? 'gifts' : 'products', en: val('en'), ar: val('ar'), price: num('pr'), max: num('mx'), size: val('sz'), badge: val('bd'), dar: val('da'), den: val('de'), cat: f.cat.value, state: f.st.value };
    const bad = [['eP', null, !n.imgs.length && 'ضيف صورة واحدة على الأقل.'], ['eN', 'en', !/[A-Za-z0-9]/.test(n.en) && 'اكتب الاسم بحروف إنجليزي.'], ['eR', 'pr', !(Number.isInteger(n.price) && n.price > 0) && 'اكتب السعر رقم صحيح، زي 100.'], ['eM', 'mx', n.kind === 'gifts' && !(Number.isInteger(n.max) && n.max > 0 && n.max < 31) && 'اكتب رقم من 1 لـ 30.']];
    let first = null;
    for (const [er, inp, m] of bad) { $('#' + er).textContent = m || ''; if (inp) $('#' + inp).setAttribute('aria-invalid', !!m); if (m && !first) first = $('#' + (inp || er)); }
    if (first) { first.scrollIntoView({ block: 'center' }); if (first.focus) first.focus({ preventScroll: true }); return; }
    const label = $('#save').textContent; busy(true, 'بننشر، متقفلش الصفحة...'); $('#eS').textContent = '';
    try {
      const id = old ? d.id : `${slug(n.en)}`, stamp = Date.now().toString(36), up = [];
      n.imgs = d.imgs.map((p, i) => { if (!p.b64) return p; p.path ||= `assets/${n.kind}/${id}-${stamp}-${i + 1}.${p.ext}`; up.push(p); return p; });
      await publish(old ? `Owner: update ${n.en}` : `Owner: add ${n.en}`, all => {
        const arr = all[n.kind], used = new Set([...all.products, ...all.gifts].map(x => x.id));
        if (old) { const k = arr.findIndex(x => x.id === id); n.id = id; if (k < 0) arr.push(toRow(n)); else arr[k] = toRow(n); }
        else { let u = id, k = 2; while (used.has(u)) u = `${id}-${k++}`; n.id = u; arr.push(toRow(n)); }
      }, up);
      up.forEach(p => { fresh[p.path] = p.url; });
      list(); toast('اتنشر. هيظهر على الموقع خلال دقيقتين، وممكن ياخد لحد 10 دقايق.', 9000);
    } catch (x) { busy(false, label); $('#eS').textContent = x instanceof Fail ? x.message : 'محصلش نشر. جرّب تاني، اللي كتبته لسه موجود.'; if (x.status === 401) { store.clear(); } }
  });
  if (old) {
    $('#del').addEventListener('click', () => { $('#delBox').hidden = false; $('#delN').focus(); });
    $('#delN').addEventListener('click', () => { $('#delBox').hidden = true; $('#del').focus(); });
    $('#delY').addEventListener('click', async () => {
      busy(true); $('#delY').textContent = 'بنمسح...';
      try { await publish(`Owner: remove ${d.en}`, all => { all[d.kind] = all[d.kind].filter(x => x.id !== d.id); all.offers.forEach(o => { if (Array.isArray(o.items)) o.items = o.items.filter(x => x !== d.id); }); }); list(); toast('اتمسح. هيختفي من الموقع خلال دقايق.', 7000); }
      catch (x) { busy(false); $('#delY').textContent = 'امسحه'; $('#eS').textContent = x instanceof Fail ? x.message : 'محصلش مسح. جرّب تاني.'; }
    });
  }
}
$('#signOut').addEventListener('click', () => { store.clear(); token = ''; data = null; signIn(); });
if (!token) signIn(); else load().then(() => { list(); if (handed) toast('دخلت على الموبايل. احفظ الصفحة على الشاشة الرئيسية عشان تلاقيها على طول.', 9000); }).catch(e => { if (e.status === 401) { store.clear(); token = ''; } if (token) { show(`<h1>منتجات FORMEK</h1><p class="err">${esc(e instanceof Fail ? e.message : 'حصلت مشكلة في التحميل.')}</p><div class="f"><button class="btn" id="again" type="button">جرّب تاني</button></div>`); $('#again').addEventListener('click', () => location.reload()); } else signIn(e.message); });
})();
