// Nature Vegetarian — main.js (vanilla, no deps)
document.addEventListener('DOMContentLoaded', () => {

  // ----- Lightbox for gallery -----
  const galleryImgs = document.querySelectorAll('.gallery-grid img');
  if (galleryImgs.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-label', 'Image viewer');
    const lbImg = document.createElement('img');
    lbImg.alt = '';
    lb.appendChild(lbImg);
    document.body.appendChild(lb);

    const open = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };

    galleryImgs.forEach(img => {
      img.addEventListener('click', () => open(img.src, img.alt));
    });
    lb.addEventListener('click', close);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lb.classList.contains('open')) close();
    });
  }

  // ----- Scroll reveal -----
  const revealTargets = document.querySelectorAll(
    '.story, .signatures, .visit, .cta-band, .menu-section, .page-header, .about-text, .about-image, .contact-block, .principle, .gallery-grid img, .map-embed, .contact-form'
  );
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => obs.observe(el));
  }

  // ----- Active nav link safety (server-rendered has .active baked in) -----
  // (no-op kept for future SPA hooks)

  // ----- Year in footer if present -----
  const yearEls = document.querySelectorAll('[data-year]');
  if (yearEls.length) {
    const y = new Date().getFullYear();
    yearEls.forEach(el => { el.textContent = y; });
  }
});
