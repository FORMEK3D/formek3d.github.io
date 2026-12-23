/* FORMEK Christmas: opening animation + site decorations. Everything lives in this file and css/xmas.css.
   - SHOW_UNTIL: last moment a new visitor sees the opening animation (once per browser).
   - DECOR_UNTIL: when the lights, snow, hat and tree come off by themselves.
   - Turn it all off now: set ENABLED to false.
   - Owner preview: any page with ?preview=1 plays the animation on every refresh. */
(() => {
const ENABLED = true;
const SHOW_UNTIL = Date.parse('2026-12-28T00:00:00+02:00');
const DECOR_UNTIL = Date.parse('2027-01-08T00:00:00+02:00');
const SEEN = 'formek-opening-seen';
if (!ENABLED || Date.now() >= DECOR_UNTIL) return;

const root = document.documentElement;
const base = (document.currentScript && document.currentScript.src || '').replace(/js\/xmas\.js.*$/, '');
const stk = n => `${base}assets/stickers/${n}.webp`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const forced = /[?&]preview=1\b/.test(location.search);
const waiting = !!window.FORMEK_COUNTDOWN;                 /* the countdown is still covering the site */
const isAr = () => root.lang !== 'en';                     /* same language as the page */
const seen = () => { try { return localStorage.getItem(SEEN) === '1'; } catch { return false; } };

/* ---------- the tree (SVG, 400 x 480) ---------- */
const INK = '#081822';
const TIERS = [[232, 408, 172], [150, 312, 138], [78, 218, 102], [22, 128, 66]];   /* top, bottom, half width */
const tierPath = ([t, b, h]) => {
  const n = 4, w = (h * 2) / n; let d = `M200 ${t} Q${200 + h * .42} ${(t + b) / 2 + 14} ${200 + h} ${b - 16}`;
  for (let i = 0; i < n; i++) d += ` q${-w / 2} ${30} ${-w} 0`;
  return d + ` Q${200 - h * .42} ${(t + b) / 2 + 14} 200 ${t}Z`;
};
const BASE = 'M138 398H262V440Q262 452 250 452H150Q138 452 138 440Z';
const STAR = 'M200 -26l13.5 27.4 30.2 4.4-21.9 21.3 5.2 30.1L200 43l-27 14.2 5.2-30.1-21.9-21.3 30.2-4.4Z';
const WIRES = ['M150 118Q204 150 252 106', 'M112 208Q206 252 292 194', 'M78 300Q206 356 326 286', 'M48 392Q206 440 352 382'];
const BALLS = [[176, 158, 0], [232, 170, 1], [140, 256, 2], [206, 268, 0], [264, 250, 1], [106, 352, 1], [170, 366, 2], [240, 366, 0], [300, 344, 2]];
const COL = ['#FF8A16', '#42A8AC', '#E8402C'];
const ball = ([x, y, c], i) => `<g class="xb" data-i="${i}"><path d="M${x - 5} ${y - 17}h10v7h-10z" fill="#E9C46A" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="14" fill="${COL[c]}" stroke="${INK}" stroke-width="4.5"/><circle cx="${x - 5}" cy="${y - 5}" r="3.6" fill="#fff" opacity=".75"/></g>`;
let uid = 0;
function tree() {
  const id = 'xt' + (++uid), all = TIERS.map(tierPath);
  return `<svg class="xtree" viewBox="-6 -44 412 520" aria-hidden="true" focusable="false">
  <defs><pattern id="${id}" width="12" height="7" patternUnits="userSpaceOnUse"><path d="M0 6.2H12" stroke="#0c4a2d" stroke-width="1.6" opacity=".55"/></pattern></defs>
  <g class="xbody"><g stroke-linejoin="round">
    ${[...all, BASE].map(d => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="24"/>`).join('')}
    ${[...all, BASE].map(d => `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="13"/>`).join('')}
    <path d="${BASE}" fill="#1b6b42" stroke="${INK}" stroke-width="5"/><path d="${BASE}" fill="url(#${id})"/>
    ${all.map((d, i) => `<path d="${d}" fill="${['#1c7a48', '#208751', '#25945a', '#2ba364'][i]}" stroke="${INK}" stroke-width="5"/><path d="${d}" fill="url(#${id})"/>`).join('')}
  </g></g>
  <g class="xwires" fill="none">${WIRES.map(d => `<path d="${d}" pathLength="1" stroke="${INK}" stroke-width="3.4"/>`).join('')}</g>
  <g class="xbulbs">${WIRES.map((d, r) => { const m = d.match(/-?[\d.]+/g).map(Number), n = 4 + r; return Array.from({ length: n }, (_, k) => { const t = (k + .5) / n, q = 1 - t, x = q * q * m[0] + 2 * q * t * m[2] + t * t * m[4], y = q * q * m[1] + 2 * q * t * m[3] + t * t * m[5]; return `<circle class="${k % 2 ? 'o' : ''}" cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="5.4"/>`; }).join(''); }).join('')}</g>
  <g class="xballs">${BALLS.map(ball).join('')}</g>
  <g class="xstar" stroke-linejoin="round"><path d="${STAR}" fill="#fff" stroke="#fff" stroke-width="18"/><path d="${STAR}" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g></svg>`;
}
const HAT = `<svg class="xhat" viewBox="0 0 120 90" aria-hidden="true"><path d="M20 64C22 26 50 6 78 12c16 4 26 18 30 34l-14 4c-6-8-12-10-16-8 8 8 12 16 13 24Z" fill="#E8402C" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="10" y="58" width="88" height="22" rx="11" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="104" cy="54" r="12" fill="#fff" stroke="${INK}" stroke-width="6"/></svg>`;

/* ---------- decorations ---------- */
function decorate() {
  const main = document.getElementById('main'); if (!main || main.querySelector('.xlights')) return;
  root.classList.add('xmas');
  const li = document.createElement('div'); li.className = 'xlights'; li.setAttribute('aria-hidden', 'true'); li.innerHTML = '<i></i><i></i>'; main.prepend(li);
  const hero = main.querySelector(':scope > section');
  if (hero) {
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    const s = document.createElement('div'); s.className = 'xsnow'; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = Array.from({ length: innerWidth < 640 ? 14 : 26 }, (_, i) => `<i style="left:${(i * 37.7 + 5) % 100}%;--s:${3 + (i * 7) % 5}px;--d:${9 + (i * 5) % 9}s;--w:${-((i * 3.7) % 16)}s;--x:${(i % 2 ? 1 : -1) * (12 + (i * 11) % 26)}px"></i>`).join('');
    hero.prepend(s);
  }
  const put = (sel, html, where = 'beforeend') => { const e = document.querySelector(sel); if (e) e.insertAdjacentHTML(where, html); };
  put('.fab', HAT);
  put('.fcrew', `<div class="xmini">${tree()}</div>`, 'afterbegin');
  put('.stage', `<div class="xmini hero">${tree()}</div>`, 'afterbegin');
}

/* ---------- opening animation ---------- */
let playing = false;
function play() {
  if (playing) return; playing = true;
  try { localStorage.setItem(SEEN, '1'); } catch {}
  const ar = isAr(), xo = document.createElement('div');
  xo.id = 'xo'; xo.lang = ar ? 'ar' : 'en'; xo.setAttribute('role', 'dialog'); xo.setAttribute('aria-label', ar ? 'افتتاح FORMEK' : 'FORMEK opening');
  xo.innerHTML = `<button class="xskip" type="button">${ar ? 'تخطّي' : 'Skip'}</button>
    <h2 class="xtitle" dir="${ar ? 'rtl' : 'ltr'}">${ar ? 'فتحنا!' : "We're open!"}</h2>
    <div class="xstage"><div class="xglow"></div><div class="xfloor"></div>
      <div class="xt">${tree()}<b class="xnoz"></b></div>
      <div class="xc blob"><img src="${stk('blobby_pointing_you')}" alt=""><img class="b" src="${stk('blobby_celebrate')}" alt=""></div>
      <div class="xc otto"><img src="${stk('otto-point-up')}" alt=""><img class="b" src="${stk('otto-clapping')}" alt=""></div>
      <div class="xc mau"><img src="${stk('cat_puffed_fur')}" alt=""><img class="b" src="${stk('cat_slow_blink')}" alt=""></div>
    </div><img class="xlogo" src="${base}assets/logo/FORMEK_logo_horizontal_dark-bg.webp" alt="FORMEK">`;
  document.body.append(xo);
  const $ = s => xo.querySelector(s), $$ = s => [...xo.querySelectorAll(s)], timers = [];
  const at = (ms, f) => timers.push(setTimeout(f, ms));
  const an = (el, k, o) => el.animate(k, { fill: 'both', easing: 'cubic-bezier(.3,.8,.3,1)', ...o });
  let over = false;
  const end = () => {
    if (over) return; over = true; timers.forEach(clearTimeout); document.removeEventListener('keydown', esc);
    root.classList.remove('xo-on'); xo.classList.add('up'); setTimeout(() => xo.remove(), 750);
  };
  const esc = e => { if (e.key === 'Escape') end(); };
  document.addEventListener('keydown', esc); $('.xskip').onclick = end; $('.xskip').focus({ preventScroll: true });

  const blob = $('.blob'), otto = $('.otto'), mau = $('.mau'), star = $('.xstar');
  const hop = (el, d, h = 9) => an(el, [{ translate: '0 0' }, { translate: `0 -${h}%`, offset: .45 }, { translate: '0 0' }], { duration: 300, delay: d, easing: 'ease-in-out' });
  const go = () => {
    /* 1. the crew arrives, the tree prints layer by layer */
    an(blob, [{ transform: 'translateX(-260%)' }, { transform: 'none' }], { duration: 650 });
    an(otto, [{ transform: 'translateX(260%)' }, { transform: 'none' }], { duration: 650, delay: 150 });
    an($('.xbody'), [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1700, delay: 500, easing: 'steps(26)' });
    an($('.xnoz'), [{ top: '94%', opacity: 1 }, { top: '6%', opacity: 1, offset: .97 }, { top: '6%', opacity: 0 }], { duration: 1760, delay: 500, easing: 'steps(26)' });
    /* 2. Blobby throws the ornaments */
    $$('.xb').forEach((b, i) => {
      const [x, y] = BALLS[i], d = 2250 + i * 170, dx = -90 - x, dy = 300 - y;
      an(b, [{ transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: 0 }, { transform: `translate(${dx}px,${dy}px) scale(.8)`, opacity: 1, offset: .05 },
        { transform: `translate(${dx * .45}px,${dy * .3 - 130}px) scale(1.15)`, opacity: 1, offset: .5 }, { transform: 'none', opacity: 1, offset: .86 }, { transform: 'scale(1.25)', opacity: 1, offset: .92 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: d, easing: 'linear' });
      if (i % 2 === 0) hop(blob, d - 60);
    });
    /* 3. Otto wraps the lights */
    $$('.xwires path').forEach((p, i) => an(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 420, delay: 2700 + i * 260, easing: 'linear' }));
    $$('.xbulbs circle').forEach((c, i) => an(c, [{ transform: 'scale(0)' }, { transform: 'scale(1.6)', offset: .6 }, { transform: 'scale(1)' }], { duration: 260, delay: 2950 + i * 48 }));
    [2700, 3000, 3300, 3600].forEach(d => hop(otto, d, 6));
    /* 4. Mau jumps with the star */
    const J = 4150, T = 1500;
    an(mau, [{ transform: 'translate(190%,40%)', opacity: 0 }, { transform: 'translate(120%,0)', opacity: 1, offset: .08 }, { transform: 'translate(62%,-250%) rotate(-10deg)', opacity: 1, offset: .42, easing: 'ease-in' },
      { transform: 'translate(58%,-256%) rotate(-4deg)', opacity: 1, offset: .56, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translate(0,0)', opacity: 1, offset: .88 }, { transform: 'translate(0,3%) scale(1.06,.92)', opacity: 1, offset: .93 }, { transform: 'none', opacity: 1 }], { duration: T, delay: J, easing: 'cubic-bezier(.2,.7,.3,1)' });
    an(star, [{ transform: 'translate(300px,420px) scale(.8)', opacity: 0 }, { transform: 'translate(260px,380px) scale(.8)', opacity: 1, offset: .1 }, { transform: 'translate(46px,-22px) scale(1)', opacity: 1, offset: .84 }, { transform: 'none', opacity: 1, offset: .95 }, { transform: 'none', opacity: 1 }], { duration: T * .5, delay: J, easing: 'cubic-bezier(.2,.7,.3,1)' });
    /* 5. lights on, we are open */
    at(J + T * .5, () => { xo.classList.add('lit'); an(star, [{ transform: 'scale(1)' }, { transform: 'scale(1.5) rotate(14deg)', offset: .4 }, { transform: 'none' }], { duration: 520 }); });
    at(J + T * .8, () => mau.classList.add('swap'));
    at(J + T * .72, () => { blob.classList.add('swap'); otto.classList.add('swap'); $('.xtitle').classList.add('on'); confetti(); [0, 340, 680].forEach(d => { hop(blob, d, 10); hop(otto, d + 120, 7); }); });
    at(J + T + 1500, end);
  };
  const confetti = () => {
    const c = ['#FF8A16', '#42A8AC', '#FFD23F', '#fff', '#E8402C'];
    for (let i = 0; i < 44; i++) {
      const p = document.createElement('i'); p.className = 'xconf'; p.style.background = c[i % 5]; $('.xstage').append(p);
      const a = (i / 44) * Math.PI * 2, r = 34 + (i * 13) % 40;
      an(p, [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}vmin,${Math.sin(a) * r * .7 - 12}vmin) rotate(${i * 47}deg)`, opacity: 1, offset: .45 }, { transform: `translate(${Math.cos(a) * r * 1.15}vmin,${Math.sin(a) * r * .7 + 34}vmin) rotate(${i * 90}deg)`, opacity: 0 }], { duration: 1900, easing: 'cubic-bezier(.15,.7,.4,1)' });
    }
  };
  /* start when the crew is loaded, but never keep anyone waiting */
  const imgs = $$('.xc img').map(i => i.decode ? i.decode().catch(() => {}) : 0);
  Promise.race([Promise.all(imgs), new Promise(r => setTimeout(r, 2500))]).then(() => { if (!over) { xo.classList.add('ready'); go(); } });
  setTimeout(end, 11000);
}

const want = () => !calm && (forced || (Date.now() < SHOW_UNTIL && !seen())) && location.hash !== '#inner';
const show = !waiting && want();
if (show) { root.classList.add('xo-on'); setTimeout(() => { if (!playing) root.classList.remove('xo-on'); }, 4000); }
const ready = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f();
ready(() => { decorate(); if (show) play(); });
addEventListener('formek:open', () => { if (want()) { root.classList.add('xo-on'); play(); } });
})();
