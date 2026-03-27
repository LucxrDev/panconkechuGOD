/* ═══════════════════════════════════════
   OMNIVERSE — script.js
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────
  // CARRUSEL
  // ─────────────────────────────────────
  const track    = document.getElementById('carouselTrack');
  const slides   = track ? track.querySelectorAll('.carousel__slide') : [];
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('carouselDots');

  let current   = 0;
  let autoTimer = null;
  const total   = slides.length;

  // Crear dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn && prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  // Swipe táctil
  let touchStartX = 0;
  track && track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track && track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      startAuto();
    }
  }, { passive: true });

  startAuto();

  // ─────────────────────────────────────
  // IMAGEN FLOTANTE — cerrar
  // ─────────────────────────────────────
  const cornerImg   = document.getElementById('cornerImage');
  const cornerClose = document.getElementById('cornerClose');

  cornerClose && cornerClose.addEventListener('click', () => {
    cornerImg.classList.add('hidden');
  });

  // ─────────────────────────────────────
  // NAVBAR — resaltar link activo al scroll
  // ─────────────────────────────────────
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.navbar__menu a');

  function onScroll() {
    let found = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) found = sec.id;
    });
    navLinks.forEach(a => {
      const href = a.getAttribute('href').replace('#', '');
      a.style.color = href === found ? 'var(--cyan)' : '';
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

});
