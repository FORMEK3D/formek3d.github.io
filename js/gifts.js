/* Custom gifts: the customer picks a design, then the shared WhatsApp flow asks for their name */
{
const C = window.FORMEK, $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gifts = (C.gifts || []).filter(g => g && g.id && g.name);
const msg = g => `Hi FORMEK! 🧡 I'd like this custom gift: ${g.name}.\n\nI'll send the name / details here.`;
const link = g => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg(g))}`;

if (gifts.length) {
  $('#giftGrid').innerHTML = gifts.map(g => `<article class="gcard">
    <div class="ph">${g.photo ? `<img src="${esc(g.photo)}" alt="${esc(g.name)}" loading="lazy">` : ''}</div>
    <h3>${esc(g.name)}</h3>${g.desc ? `<p>${esc(g.desc)}</p>` : ''}
    <a class="btn" href="${link(g)}">Choose this design</a></article>`).join('');
  $('#giftGrid').hidden = false;
} else {
  $('#giftEmpty').hidden = false;
}
}
