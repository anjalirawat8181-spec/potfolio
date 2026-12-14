window.Effects = (() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupNavScrollSpy() {
  const links = $$('nav.links a');
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.remove('active'));
    const a = map.get(e.target.id); if (a) a.classList.add('active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => io.observe(s));
}

function setupScrollProgress() {
  const bar = $('#scroll-progress');
  const upd = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.height = (max > 0 ? Math.min(1, scrollY / max) * 100 : 0) + 'vh';
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

function setupScrollReveal() {
  const els = $$('.rv');
  if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

function fmt(el, v) {
  const d = +(el.dataset.decimals || 0);
  const s = d ? v.toFixed(d) : Math.round(v).toLocaleString('en-US');
  return s + (el.dataset.suffix || '');
}
function setupCountUp() {
  const els = $$('.count-up[data-target]');
  if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.textContent = fmt(e, +e.dataset.target)); return; }
  els.forEach(e => e.textContent = fmt(e, 0));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    io.disconnect();
    els.forEach(el => {
      const target = +el.dataset.target, t0 = performance.now();
      (function step(n) {
        const p = Math.min(1, (n - t0) / 1200), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(el, target * eased);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }), { threshold: 0.2 });
  io.observe($('#wins'));
}

function setupSmoothAnchorNav() {
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }));
}

function setupHeroCards() {
  const cards = $$('.hc');
  cards.forEach(c => $('.hc-head', c).addEventListener('click', () => {
    const open = !c.classList.contains('open');
    cards.forEach(o => { o.classList.remove('open'); $('.hc-head', o).setAttribute('aria-expanded', 'false'); });
    if (open) { c.classList.add('open'); $('.hc-head', c).setAttribute('aria-expanded', 'true'); }
  }));
}

return {
  init() {
    setupHeroCards();
    setupNavScrollSpy(); setupScrollProgress();
    setupScrollReveal(); setupCountUp(); setupSmoothAnchorNav();
  },
};
})();
