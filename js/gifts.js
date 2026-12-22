/* Custom gifts: the customer picks a design, then the shared WhatsApp flow asks for their name */
{
const C = window.FORMEK, { T, TT, lang } = window.FORMEK_I18N, $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gifts = (C.gifts || []).filter(g => g && g.id && g.name);
const link = g => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(TT('wa_gift_design', { name: g.name }))}`;
if (gifts.length) {
  $('#giftGrid').innerHTML = gifts.map(g => {
    const name = (lang === 'ar' && g.name_ar) || g.name, desc = (lang === 'ar' && g.desc_ar) || g.desc;
    return `<article class="gcard">
    <div class="ph">${g.photo ? `<img src="${esc(g.photo)}" alt="${esc(name)}" loading="lazy">` : ''}</div>
    <h3>${esc(name)}</h3>${desc ? `<p>${esc(desc)}</p>` : ''}
    <a class="btn" href="${link(g)}">${T('choose_design')}</a></article>`;
  }).join('');
  $('#giftGrid').hidden = false;
} else {
  $('#giftEmpty').hidden = false;
}
}
