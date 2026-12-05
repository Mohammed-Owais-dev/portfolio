// 1) Hero spotlight follows the cursor  2) project cards reveal once on scroll
const hero = document.querySelector('.hero');
if (hero && matchMedia('(pointer:fine)').matches) hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
const els = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  els.forEach(el => io.observe(el));
} else els.forEach(el => el.classList.add('is-in'));

// Scroll progress bar + back-to-top button
const bar = document.createElement('div'); bar.className = 'progress';
const toTop = document.createElement('button'); toTop.className = 'to-top'; toTop.setAttribute('aria-label', 'Back to top'); toTop.innerHTML = '&#8593;';
document.body.append(bar, toTop);
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  toTop.classList.toggle('show', scrollY > 600);
}, { passive: true });
