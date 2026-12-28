/* Custom gifts (list in js/config.js).
   With a price + maxLetters: the customer writes the name and adds it to the cart.
   Without them: the button opens the shared WhatsApp flow. */
{
const C = window.FORMEK, { T, TT, lang } = window.FORMEK_I18N, G = window.FORMEK_GIFTS, $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gifts = (C.gifts || []).filter(g => g && g.id && g.name);
const link = g => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(TT('wa_gift_design', { name: g.name }))}`;
const named = g => g.price > 0 && g.maxLetters > 0 && !g.soldOut;
if (gifts.length) {
  const grid = $('#giftGrid');
  grid.innerHTML = gifts.map((g, i) => {
    const name = (lang === 'ar' && g.name_ar) || g.name, desc = (lang === 'ar' && g.desc_ar) || g.desc;
    const action = named(g)
      ? `<form class="gform" data-gift="${i}" novalidate>
      <label for="gn${i}">${T('gift_name')}</label>
      <input id="gn${i}" name="giftname" maxlength="${g.maxLetters}" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done" placeholder="${esc(TT('gift_name_ph'))}" aria-describedby="gh${i} ge${i}">
      <p class="ghint" id="gh${i}">${esc(TT('gift_name_hint', { n: g.maxLetters }))}</p>
      <p class="err" id="ge${i}" role="alert"></p>
      <button class="btn" type="submit">${T('add_cart')}</button></form>`
      : g.soldOut
        ? `<p class="gdesc"><b>${T('sold_out')}</b></p><a class="btn navy" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent(TT('wa_restock', { name: g.name }))}">${T('ask_restock')}</a>`
        : `<a class="btn" href="${link(g)}">${T('choose_design')}</a>`;
    return `<article class="gcard">
    <div class="ph">${g.photo ? `<img src="${esc(g.photo)}" alt="${esc(name)}" width="1080" height="1350">` : ''}</div>
    <div class="ginfo"><h2>${esc(name)}</h2>${g.price > 0 ? `<p class="price">${G.priceHTML(g)}</p>` : ''}${desc ? `<p class="gdesc">${esc(desc)}</p>` : ''}
    ${action}</div></article>`;
  }).join('');
  grid.classList.toggle('one', gifts.length === 1);
  grid.addEventListener('submit', e => {
    const f = e.target.closest('.gform'); if (!f) return;
    e.preventDefault();
    const input = f.giftname, ok = G.addName(gifts[+f.dataset.gift], input.value);
    f.querySelector('.err').textContent = ok ? '' : TT('gift_name_err');
    input.setAttribute('aria-invalid', !ok);
    if (ok) { input.value = ''; input.blur(); } else input.focus();
  });
  grid.hidden = false;
} else {
  $('#giftEmpty').hidden = false;
}
}
