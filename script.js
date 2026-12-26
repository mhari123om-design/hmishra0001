/**
 * H.MISHRA0001 - Site interactions
 * - Sticky nav state
 * - Mobile menu
 * - Scroll reveal
 * - Contact form -> mailto (no data stored on server)
 */
(() => {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');

  // Year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky nav
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close menu when a link is clicked
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        toggle.click();
        toggle.focus();
      }
    });

    // Reset menu state on desktop resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 760) {
          menu.classList.remove('open');
          toggle.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }, 100);
    });
  }

  // Scroll reveal (progressive enhancement)
  const revealTargets = [
    '.about-media', '.about-content',
    '.service-card', '.work-card',
    '.process-step', '.contact-intro', '.contact-form-wrap',
    '.section-head'
  ];
  const targets = document.querySelectorAll(revealTargets.join(','));
  if ('IntersectionObserver' in window && targets.length) {
    targets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // Contact form -> mailto
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const service = form.elements['service'].value;
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        showNote('Please fill in your name, email, and project details.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNote('Please enter a valid email address.', 'error');
        return;
      }

      const subject = `Project Inquiry (${service}) - ${name}`;
      const body = [
        `Hi H.MISHRA0001,`,
        ``,
        `My name: ${name}`,
        `My email: ${email}`,
        `Service needed: ${service}`,
        ``,
        `Project details:`,
        message,
        ``,
        `Sent from hmishra0001 website contact form.`
      ].join('\n');

      const mailto = `mailto:contact.hmishra0001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showNote('Opening your email app...', 'success');
      window.location.href = mailto;
    });
  }

  function showNote(msg, type) {
    if (!note) return;
    note.textContent = msg;
    note.className = 'form-note ' + (type || '');
  }
})();
