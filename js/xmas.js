/* FORMEK Christmas: opening film + site decorations. Everything lives in this file and css/xmas.css.
   - SHOW_UNTIL: last moment a new visitor sees the opening film (once per browser).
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

/* ---------- opening film (assets/video/opening.mp4) ---------- */
let playing = false;
const FILM = `${base}assets/video/opening.mp4`;
function play() {
  if (playing) return; playing = true;
  const ar = isAr(), xo = document.createElement('div');
  xo.id = 'xo'; xo.lang = ar ? 'ar' : 'en'; xo.setAttribute('role', 'dialog'); xo.setAttribute('aria-label', ar ? 'فيلم افتتاح FORMEK' : 'FORMEK opening film');
  xo.style.setProperty('--poster', `url("${base}assets/video/opening-poster.jpg")`);
  xo.innerHTML = `<video playsinline webkit-playsinline preload="auto" disablepictureinpicture tabindex="-1" src="${FILM}"></video>`;
  document.body.append(xo);
  const v = xo.querySelector('video');
  let over = false, started = false;
  const end = () => {
    if (over) return; over = true; document.removeEventListener('keydown', esc); clearInterval(watch);
    root.classList.remove('xo-on'); xo.classList.add('up'); setTimeout(() => { v.pause(); v.removeAttribute('src'); v.load(); xo.remove(); }, 750);
  };
  const esc = e => { if (e.key === 'Escape') end(); };
  document.addEventListener('keydown', esc); xo.tabIndex = -1; xo.focus({ preventScroll: true });
  v.addEventListener('playing', () => { started = true; xo.classList.add('ready'); try { localStorage.setItem(SEEN, '1'); } catch {} });
  v.addEventListener('ended', end); v.addEventListener('error', end);
  /* sound: try with sound first. Browsers refuse that until the visitor has touched the page, so then it
     plays silent and the first touch anywhere on the film turns the sound on (no button). */
  const silent = () => { v.muted = true; const m = v.play(); if (m && m.catch) m.catch(() => setTimeout(() => { if (!started) end(); }, 1200)); };
  v.muted = false; v.volume = .8;
  const go = v.play(); if (go && go.catch) go.catch(() => { if (!over) silent(); });
  const loud = () => { if (v.muted) { v.muted = false; const m = v.play(); if (m && m.catch) m.catch(silent); } };
  ['click', 'touchend', 'keydown'].forEach(n => xo.addEventListener(n, loud));
  /* never keep anyone waiting: leave if it has not started in 5 s, or if it stalls */
  let last = -1, still = 0; const t0 = Date.now();
  const watch = setInterval(() => {
    if (!started) { if (Date.now() - t0 > 5000) end(); return; }
    if (document.hidden) return;
    still = v.currentTime === last ? still + 1 : 0; last = v.currentTime; if (still >= 6) end();
  }, 500);
}

const want = () => !calm && (forced || (Date.now() < SHOW_UNTIL && !seen())) && location.hash !== '#inner';
const show = !waiting && want();
if (show) { root.classList.add('xo-on'); setTimeout(() => { if (!playing) root.classList.remove('xo-on'); }, 4000); }
const ready = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f();
ready(() => { decorate(); if (show) play(); });
/* the countdown page loads the film quietly in its last 5 minutes, so it starts at once */
if (waiting && !calm) { const pre = setInterval(() => { const l = window.FORMEK_OPENS_AT - Date.now(); if (l < 3e5) { clearInterval(pre); fetch(FILM).catch(() => {}); } }, 2000); }
addEventListener('formek:open', () => { if (want()) { root.classList.add('xo-on'); play(); } });
})();
