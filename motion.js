'use strict';
/* motion.js — transition layer on top of app.js / experience.js. It never changes catalog state itself.
   The show piece is the language entry (production-line vignette + O-ring aperture); everywhere else it only
   adds short fades. Delete the motion.* tags in index.html to remove it. */
(() => {
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (reduce.matches) return;
root.classList.add('fx-on');
const $ = (s, r = document) => r.querySelector(s);

/* ---------- A1. production-line vignette on the language entry ---------- */
const visual = $('.welcome-visual');
if (visual) {
  const pt = (cx, cy, r, deg) => [(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(1), (cy + r * Math.sin(deg * Math.PI / 180)).toFixed(1)];
  const spokes = (cx, cy, r) => [0, 60, 120].map(a => { const [x1, y1] = pt(cx, cy, r, a), [x2, y2] = pt(cx, cy, r, a + 180); return `<line class="mf-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join('');
  const ticks = Array.from({ length: 9 }, (_, i) => { const a = -154 + i * 16, [x1, y1] = pt(432, 62, i % 4 ? 23 : 25, a), [x2, y2] = pt(432, 62, 20, a); return `<line class="mf-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join('');
  const MATS = [['nbr', 'NBR', 160], ['vmq', 'VMQ', 165], ['fkm', 'FKM', 177]];
  const part = ([cls, name], i) => `<g class="mf-part mf-${cls}" style="animation-delay:${(2.4 * i - 7.2).toFixed(1)}s"><ellipse cx="235" cy="143" rx="13" ry="5"/>${cls === 'vmq' ? '<ellipse class="hi" cx="235" cy="143" rx="13" ry="5"/>' : ''}<text class="mf-text" x="235" y="131" text-anchor="middle">${name}</text></g>`;
  const temp = ([cls, name, t], i) => `<text class="mf-text red mf-temp" style="animation-delay:${(2.4 * (i - 1) - 7.2).toFixed(1)}s" x="235" y="18" text-anchor="middle">${name} ${t}°C</text>`;
  visual.insertAdjacentHTML('beforeend', `
<svg class="mf-scene" viewBox="0 0 480 172" role="img" aria-label="橡膠與矽膠、氟橡膠零件的製造流程示意：混煉、熱壓成型、輸送、硬度檢驗">
  <line class="mf-line" x1="0" y1="164" x2="480" y2="164"/>
  <!-- factory -->
  <g class="mf-smoke"><circle cx="80" cy="70" r="3.5"/><circle cx="80" cy="70" r="3.5"/><circle cx="80" cy="70" r="3.5"/></g>
  <path class="mf-ink" d="M6 164V118l20-14v14l20-14v14l20-14v60M74 164V78h12v86"/>
  <path class="mf-line" d="M13 130h8v8h-8zM33 130h8v8h-8zM53 130h8v8h-8zM13 146h8v8h-8zM33 146h8v8h-8zM53 146h8v8h-8z"/>
  <text class="mf-text" x="6" y="98">SINCE 1971</text>
  <!-- hopper + two-roll mill -->
  <circle class="mf-pellet" cx="141" cy="82" r="1.6"/><circle class="mf-pellet" cx="145" cy="80" r="1.6"/><circle class="mf-pellet" cx="148" cy="83" r="1.6"/>
  <path class="mf-solid" d="M130 62h30l-8 18h-14z"/>
  <path class="mf-ink" d="M114 164V100M176 164V100"/>
  <g class="mf-roll-a"><circle class="mf-solid" cx="130" cy="122" r="15"/>${spokes(130, 122, 15)}</g>
  <g class="mf-roll-b"><circle class="mf-solid" cx="160" cy="122" r="15"/>${spokes(160, 122, 15)}</g>
  <path class="mf-sheet" d="M145 108v40q0 12 14 12h36"/>
  <text class="mf-text" x="145" y="56" text-anchor="middle">MIXING</text>
  <!-- conveyor -->
  <path class="mf-ink" d="M206 150h262a7 7 0 0 1 0 14H206a7 7 0 0 1 0-14z"/>
  <line class="mf-belt" x1="206" y1="157" x2="468" y2="157"/>
  <g class="mf-wheel"><circle class="mf-solid" cx="206" cy="157" r="4"/><line class="mf-line" x1="202" y1="157" x2="210" y2="157"/></g>
  <g class="mf-wheel"><circle class="mf-solid" cx="468" cy="157" r="4"/><line class="mf-line" x1="464" y1="157" x2="472" y2="157"/></g>
  <!-- parts leaving the press: black rubber and translucent silicone, alternating -->
  ${MATS.map(part).join('')}
  <!-- moulding press -->
  <g class="mf-heat"><path d="M223 44q-4-5 0-10t0-10"/><path d="M235 44q-4-5 0-10t0-10"/><path d="M247 44q-4-5 0-10t0-10"/></g>
  <path class="mf-ink" d="M211 150V56M259 150V56"/>
  <g class="mf-platen"><rect class="mf-solid" x="231" y="30" width="8" height="66"/><rect class="mf-dark" x="215" y="96" width="40" height="9" rx="1"/></g>
  <rect class="mf-solid" x="205" y="48" width="60" height="11" rx="1"/>
  <g class="mf-spark"><path class="mf-red" d="M208 143l-6-3M208 147h-7M262 143l6-3M262 147h7"/></g>
  ${MATS.map(temp).join('')}
  <!-- hardness gauge -->
  <line class="mf-line mf-probe" x1="432" y1="88" x2="432" y2="136"/>
  <circle class="mf-solid" cx="432" cy="62" r="26"/>${ticks}
  <line class="mf-red mf-needle" x1="432" y1="62" x2="432" y2="43"/>
  <circle class="mf-dark" cx="432" cy="62" r="2.2"/>
  <text class="mf-text" x="432" y="78" text-anchor="middle">SHORE A</text>
  <text class="mf-text red mf-ok" x="432" y="26" text-anchor="middle">HARDNESS OK</text>
  <text class="mf-text" x="330" y="112" text-anchor="middle">MOULDED · INSPECTED</text>
</svg>`);
}

/* ---------- A2. language cards lean toward the pointer ---------- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let hot = null;
  $('#welcome-screen')?.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.language-card');
    if (hot && hot !== card) { hot.style.removeProperty('--rx'); hot.style.removeProperty('--ry'); hot = null; }
    if (!card) return;
    hot = card;
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((x - .5) * 12).toFixed(2) + 'deg'); card.style.setProperty('--rx', ((.5 - y) * 12).toFixed(2) + 'deg');
  }, { passive: true });
}

/* ---------- A3. O-ring aperture ---------- */
function countUp(el, to, ms, from = 0) {
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function heroIn() { root.classList.remove('fx-hero'); void root.offsetWidth; root.classList.add('fx-hero'); }
function iris(x, y) {
  const el = document.createElement('div');
  el.className = 'fx-iris'; el.setAttribute('aria-hidden', 'true');
  el.style.setProperty('--fx-x', x + 'px'); el.style.setProperty('--fx-y', y + 'px');
  const ticks = Array.from({ length: 12 }, (_, i) => `<line class="tick" x1="60" y1="-3" x2="60" y2="${i % 3 ? 1 : 4}" transform="rotate(${i * 30} 60 60)"/>`).join('');
    const [mat, temp] = [['NBR', 160], ['VMQ', 165], ['FKM', 177]][Math.floor(Math.random() * 3)];
  const plate = (cls, y, pinY) => `<g class="${cls}"><rect class="plate" x="-8" y="${y}" width="136" height="12" rx="1.5"/><line class="pin" x1="4" y1="${pinY}" x2="4" y2="${pinY + 9}"/><line class="pin" x1="116" y1="${pinY}" x2="116" y2="${pinY + 9}"/></g>`;
  el.innerHTML = `<div class="fx-iris-mark"><svg viewBox="-12 -24 144 168">${plate('mould-top', -12, -21)}${plate('mould-bottom', 120, 132)}${ticks}<circle class="ring-dash" cx="60" cy="60" r="66"/><circle class="ring-red" cx="60" cy="60" r="54"/><circle class="ring-main" cx="60" cy="60" r="54"/></svg><strong>AC RUBBER</strong><small>${mat} · <span>25</span>°C · VULCANIZING</small></div>`;
  document.body.append(el);
  root.classList.add('fx-hold');
  requestAnimationFrame(() => el.classList.add('is-cover'));
  countUp($('small span', el), temp, 1000, 25);
  setTimeout(() => {
    root.classList.remove('fx-hold');
    el.classList.remove('is-cover'); el.classList.add('is-open');
    setTimeout(heroIn, 180);
    setTimeout(() => el.remove(), 1000);
  }, 1350);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-enter-language]');
  if (b && !b.disabled) iris(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
}, true);

/* ---------- B. everywhere else: a short cross-fade between views ---------- */
let bypass = false;
function isNav(b) {
  const d = b.dataset, a = d.action;
  if (b.closest('#welcome-screen')) return false;
  return !!(d.category || d.searchCode || d.page || d.clear || ['home', 'catalog', 'reset', 'favorites', 'continue-shopping', 'view-grid', 'view-list'].includes(a));
}
function instantScroll(run) {
  const sv = Element.prototype.scrollIntoView, st = window.scrollTo;
  Element.prototype.scrollIntoView = function (o) { return sv.call(this, typeof o === 'object' ? { ...o, behavior: 'instant' } : o); };
  window.scrollTo = function (o, y) { return typeof o === 'object' ? st.call(window, { ...o, behavior: 'instant' }) : st.call(window, o, y); };
  try { run(); } finally { Element.prototype.scrollIntoView = sv; window.scrollTo = st; }
}
document.addEventListener('click', e => {
  if (bypass) return;
  const b = e.target.closest('button'); if (!b || !isNav(b)) return;
  if (!document.startViewTransition) { requestAnimationFrame(() => { const s = $('#catalog-section'); s.classList.remove('fx-swap'); void s.offsetWidth; s.classList.add('fx-swap'); }); return; }
  e.stopPropagation(); e.preventDefault();
  const vt = document.startViewTransition(() => { bypass = true; try { instantScroll(() => b.click()); } finally { bypass = false; } });
  vt.ready.catch(() => {}); vt.finished.catch(() => {});
}, true);
function dressCards() { document.querySelectorAll('#product-list .product-card').forEach((c, i) => c.style.setProperty('--fx-i', String(Math.min(i, 8)))); }
document.addEventListener('catalog:rendered', dressCards); dressCards();
reduce.addEventListener('change', () => { if (reduce.matches) root.classList.remove('fx-on', 'fx-hero', 'fx-hold'); });
})();
