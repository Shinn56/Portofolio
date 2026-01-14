/* script.js
 - Slider otomatis + manual
 - Halaman transisi halus (intercept link clicks)
 - Toggle hamburger (CSS-only nav fallback)
 - Simple form submit demo (prevent default + flash)
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- Slider ---
  const slider = document.querySelector('.slides');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.s-prev');
  const nextBtn = document.querySelector('.s-next');
  let idx = 0;
  const total = slides.length;
  let auto = true;
  let interval = 4500;
  let timer;

  function goTo(i) {
    idx = (i + total) % total;
    slider.style.transform = `translateX(-${idx * 100}%)`;
    resetTimer();
  }
  function next() { goTo(idx + 1); }
  function prev() { goTo(idx - 1); }

  function startTimer() {
    timer = setInterval(() => { next(); }, interval);
  }
  function resetTimer() {
    if (timer) clearInterval(timer);
    if (auto) startTimer();
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => { auto = false; next(); });
    prevBtn.addEventListener('click', () => { auto = false; prev(); });
  }
  // start
  startTimer();

  // Pause on hover
  const mainSlider = document.getElementById('main-slider');
  if (mainSlider) {
    mainSlider.addEventListener('mouseenter', () => { auto = false; if (timer) clearInterval(timer); });
    mainSlider.addEventListener('mouseleave', () => { auto = true; resetTimer(); });
  }

  // --- Page transition (simple) ---
  const overlay = document.getElementById('page-overlay');
  const links = document.querySelectorAll('a[data-link], a[data-link="true"]');
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const href = a.getAttribute('href');
      if (!href) return;
      overlay.style.opacity = '1';
      overlay.style.transform = 'scaleY(1)';
      setTimeout(() => { window.location.href = href; }, 520);
    });
  });

  // Smooth scroll for internal anchors
  const scrollLinks = document.querySelectorAll('a[data-scroll]');
  scrollLinks.forEach(s => {
    s.addEventListener('click', (e) => {
      e.preventDefault();
      const href = s.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const el = document.querySelector(href);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // --- Hamburger toggle (simple) ---
  const hamb = document.getElementById('hambtn');
  const hamb2 = document.getElementById('hambtn-2');
  const navLinks = document.querySelector('.nav-links');
  [hamb, hamb2].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (!navLinks) return;
      navLinks.classList.toggle('open');
      btn.classList.toggle('active');
    });
  });

  // Basic form demo behaviour
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // visual feedback
      const btn = form.querySelector('button[type="submit"]');
      const old = btn.innerText;
      btn.innerText = 'Terkirim ✓';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerText = old;
        btn.disabled = false;
        form.reset();
        // small flash overlay
        overlay.style.opacity = '1';
        overlay.style.transform = 'scaleY(1)';
        setTimeout(() => { overlay.style.opacity = '0'; overlay.style.transform = 'scaleY(0)'; }, 500);
      }, 1000);
    });
  }

  // Set year
  const y = new Date().getFullYear();
  const y1 = document.getElementById('year');
  const y2 = document.getElementById('year-2');
  if (y1) y1.textContent = y;
  if (y2) y2.textContent = y;
});
