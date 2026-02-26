
  /* ✅ Sticky nav shadow via IntersectionObserver — no scroll listener */
  const nav = document.querySelector('.site-header');
  const sentinel = document.createElement('div');
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => nav.classList.toggle('scrolled', !e.isIntersecting)).observe(sentinel);

  /* ✅ Scroll reveal — IntersectionObserver, one callback for all elements */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ✅ Newsletter form — lightweight submit handler */
  function handleNewsletterSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = '✓ You\'re subscribed!';
    btn.style.background = '#27ae60';
    e.target.querySelector('input').disabled = true;
    btn.disabled = true;
  }

  /* ✅ Nav mobile toggle — minimal, no jQuery */
  const toggleBtn = document.querySelector('.nav-toggle-btn');
  const siteNav = document.querySelector('.site-nav');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !expanded);
      siteNav.style.display = expanded ? '' : 'flex';
    });
  }