(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const progress = document.querySelector('.scroll-progress');
  const loader = document.querySelector('.loader');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => setTimeout(() => loader?.classList.add('done'), 280));
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };
  updateScroll(); window.addEventListener('scroll', updateScroll, { passive: true });

  const closeMenu = () => {
    toggle?.classList.remove('active'); mobileNav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
  };
  toggle?.addEventListener('click', () => {
    const open = !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', open); toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('menu-open', open);
  });
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

  // Small pointer glow on fine-pointer devices only.
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduceMotion) {
    const glow = document.querySelector('.cursor-glow');
    window.addEventListener('pointermove', e => {
      if (glow) { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; }
    }, { passive: true });
  }
})();
