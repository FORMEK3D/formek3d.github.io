/* FORMEK opening countdown.
   Covers every page until OPENS_AT, then opens the site by itself (no edit needed).
   - Change the opening time: edit OPENS_AT (Cairo time, +02:00 in winter).
   - Turn it off now: set ENABLED to false.
   - Owner preview: add ?preview=1 to any page link to see the site behind it (that tab only). */
(() => {
const ENABLED = true;
const OPENS_AT = Date.parse('2026-12-24T19:00:00+02:00');
const PREVIEW = 'formek-preview';

let preview = /[?&]preview=1\b/.test(location.search);
try { if (preview) sessionStorage.setItem(PREVIEW, '1'); else preview = sessionStorage.getItem(PREVIEW) === '1'; } catch {}
if (!ENABLED || preview || Date.now() >= OPENS_AT) return;
window.FORMEK_COUNTDOWN = true; window.FORMEK_OPENS_AT = OPENS_AT;               /* js/xmas.js waits for 'formek:open' */

const TX = {
  ar: { kicker: 'ستوديو طباعة 3D · القاهرة', today: 'الافتتاح النهارده', tomorrow: 'الافتتاح بكرة', other: 'الافتتاح قريب',
        when: 'الخميس 24 ديسمبر، الساعة 7 مساءً', h: 'ساعة', m: 'دقيقة', s: 'ثانية', bubble: 'متبصليش.. مش هفتح لحد.',
        ig: 'تابعنا على إنستجرام', wa: 'كلمنا على واتساب', msg: 'أهلاً FORMEK\u200F! 🧡 عندي سؤال قبل الافتتاح.', sw: 'EN', swl: 'Switch to English', alt: 'Blobby وOtto وMau فريق FORMEK' },
  en: { kicker: '3D printing studio · Cairo', today: 'We open today', tomorrow: 'We open tomorrow', other: 'Opening soon',
        when: 'Thursday 24 December, 7 PM', h: 'Hours', m: 'Minutes', s: 'Seconds', bubble: "Don't look at me. I'm not opening.",
        ig: 'Follow on Instagram', wa: 'Message us', msg: 'Hi FORMEK! 🧡 I have a question before the opening.', sw: 'عربي', swl: 'التبديل للعربي', alt: 'Blobby, Otto and Mau, the FORMEK crew' }
};
let lang = 'ar';
try { if (localStorage.getItem('formek-lang-v1') === 'en') lang = 'en'; } catch {}

const css = document.createElement('style');
css.textContent = `
html.cd-on,html.cd-on body{overflow:hidden!important}
html.cd-on body>*:not(#cd){visibility:hidden!important}
html.cd-on{background:#0F2431}
#cd{position:fixed;inset:0;z-index:9999;overflow:auto;background-color:#0F2431;color:#fff;font-family:Montserrat,Cairo,system-ui,sans-serif;
 background-image:linear-gradient(#17323f 1px,transparent 1px),linear-gradient(90deg,#17323f 1px,transparent 1px);background-size:44px 44px;transition:opacity .6s}
#cd[dir=rtl]{font-family:Cairo,system-ui,sans-serif}
#cd.bye{opacity:0}
#cd .in{min-height:100%;box-sizing:border-box;max-width:760px;margin:0 auto;padding:18px 20px 28px;display:flex;flex-direction:column;align-items:center;text-align:center}
#cd .top{width:100%;display:flex;justify-content:space-between;align-items:center}
#cd .top img{width:150px;height:auto;display:block}
#cd .sw{min-width:48px;min-height:44px;padding:0 14px;border:2px solid #31505f;border-radius:14px;background:none;color:#fff;font:800 15px/1 Cairo,Montserrat,sans-serif;cursor:pointer}
#cd .mid{margin:auto 0;padding:14px 0;width:100%}
#cd .k{margin:0 0 6px;color:#42A8AC;font-weight:800;font-size:15px}
#cd h1{margin:0;color:#fff;font:900 clamp(38px,10vw,72px)/1.15 inherit;font-family:inherit;font-weight:900;font-size:clamp(38px,10vw,72px);line-height:1.15;text-transform:none}
#cd .t{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:480px;margin:18px auto 12px}
#cd .b{background:#FF8A16;color:#0F2431;border-radius:18px;padding:12px 4px 10px;box-shadow:0 6px 0 #c96504}
#cd .b b{display:block;font:900 clamp(42px,13vw,72px)/1 Montserrat,sans-serif;font-variant-numeric:tabular-nums}
#cd .b i{display:block;margin-top:6px;font-style:normal;font-weight:800;font-size:15px}
#cd .w{margin:0;font-weight:700;font-size:17px;color:#dfe6ea}
#cd .cd-crew{position:relative;width:min(320px,72vw,36vh);margin:58px auto 0}
#cd .cd-crew img{width:100%;height:auto!important;aspect-ratio:auto!important;background:none!important;border-radius:0;display:block}
#cd .say{position:absolute;bottom:calc(100% - 26px);right:-14px;background:#fff;color:#0F2431;border-radius:16px;padding:9px 14px;font-weight:900;font-size:15px;line-height:1.3;width:max-content;max-width:230px}
#cd .say::after{content:"";position:absolute;right:34px;top:calc(100% - 2px);border:10px solid transparent;border-top:14px solid #fff;border-bottom:0}
#cd .go{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:18px}
#cd .go a{min-height:48px;display:inline-flex;align-items:center;padding:0 24px;border-radius:999px;font-weight:800;font-size:16px;text-decoration:none;border:3px solid #FF8A16;background:#FF8A16;color:#0F2431}
#cd .go a+a{background:none;border-color:#fff;color:#fff}
#cd a:focus-visible,#cd button:focus-visible{outline:3px solid #42A8AC;outline-offset:3px}
@media(prefers-reduced-motion:reduce){#cd{transition:none}}`;
document.head.append(css);
document.documentElement.classList.add('cd-on');

const base = new URL('..', document.currentScript.src).href;
const day = t => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
let el, timer;

function draw() {
  const x = TX[lang], d = day(Date.now());
  const h = d === day(OPENS_AT) ? x.today : d === day(OPENS_AT - 864e5) ? x.tomorrow : x.other;
  el.lang = lang; el.dir = lang === 'ar' ? 'rtl' : 'ltr';
  el.innerHTML = `<div class="in">
    <div class="top"><img src="${base}assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK"><button class="sw" type="button" aria-label="${x.swl}">${x.sw}</button></div>
    <div class="mid"><p class="k">${x.kicker}</p><h1>${h}</h1>
      <div class="t" dir="ltr" role="timer"><div class="b"><b id="cdh"></b><i>${x.h}</i></div><div class="b"><b id="cdm"></b><i>${x.m}</i></div><div class="b"><b id="cds"></b><i>${x.s}</i></div></div>
      <p class="w">${x.when}</p>
      <div class="cd-crew"><span class="say">${x.bubble}</span><img src="${base}assets/stickers/crew-team.webp" alt="${x.alt}"></div>
      <div class="go"><a href="https://instagram.com/formek.3d" target="_blank" rel="noopener">${x.ig}</a><a data-direct href="https://wa.me/201001106774?text=${encodeURIComponent(x.msg)}">${x.wa}</a></div>
    </div></div>`;
  el.querySelector('.sw').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; draw(); tick(); el.querySelector('.sw').focus(); };
}
function tick() {
  const left = Math.ceil((OPENS_AT - Date.now()) / 1000);
  if (left <= 0) {
    clearInterval(timer); document.documentElement.classList.remove('cd-on');
    window.FORMEK_COUNTDOWN = false; dispatchEvent(new Event('formek:open'));
    el.classList.add('bye'); setTimeout(() => el.remove(), 650); return;
  }
  const p = n => String(n).padStart(2, '0');
  el.querySelector('#cdh').textContent = p(Math.floor(left / 3600));
  el.querySelector('#cdm').textContent = p(Math.floor(left / 60) % 60);
  el.querySelector('#cds').textContent = p(left % 60);
}
function start() {
  el = document.createElement('div'); el.id = 'cd';
  document.body.append(el); draw(); tick();
  timer = setInterval(tick, 1000);
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
