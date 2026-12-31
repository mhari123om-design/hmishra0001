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

  // PWA install
  let deferredPrompt = null;
  const installBtn = document.getElementById('installAppBtn');
  const installNote = document.getElementById('installNote');
  const appDownloadLink = document.getElementById('appDownloadLink');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = 'inline-flex';
    if (installNote) installNote.textContent = 'App ready: click "Download App" to install H.MISHRA0001 on your device.';
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (_) {}
      deferredPrompt = null;
      if (installBtn) installBtn.style.display = 'none';
      return;
    }
    // Fallback instructions
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const msg = isIOS
      ? 'To install: tap Share, then "Add to Home Screen".'
      : 'To install: open browser menu (?) and tap "Install app" or "Add to Home screen".';
    if (installNote) { installNote.textContent = msg; installNote.className = 'form-note'; }
    alert(msg);
  }

  if (installBtn) installBtn.addEventListener('click', triggerInstall);
  if (appDownloadLink) {
    appDownloadLink.addEventListener('click', (e) => {
      if (deferredPrompt) { e.preventDefault(); triggerInstall(); }
    });
  }

  window.addEventListener('appinstalled', () => {
    if (installNote) { installNote.textContent = 'H.MISHRA0001 app installed successfully.'; installNote.className = 'form-note success'; }
    if (installBtn) installBtn.style.display = 'none';
  });

  // Service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Contact form -> real submit (FormSubmit) with basic validation
  if (form) {
    form.addEventListener('submit', (e) => {
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();
      if (!name || !email || !message) {
        e.preventDefault();
        showNote('Please fill in your name, email, and project details.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        e.preventDefault();
        showNote('Please enter a valid email address.', 'error');
        return;
      }
      showNote('Sending your inquiry...', 'success');
      // allow normal form submit to FormSubmit
    });
  }

  function showNote(msg, type) {
    if (!note) return;
    note.textContent = msg;
    note.className = 'form-note ' + (type || '');
  }
})();


// Demo embed on main page
(function(){
  var btn = document.getElementById('loadDemoBtn');
  var wrap = document.getElementById('demoEmbedWrap');
  var frame = document.getElementById('demoEmbedFrame');
  if(!btn || !wrap || !frame) return;
  btn.addEventListener('click', function(){
    if(!frame.src) frame.src = 'demo.html';
    wrap.style.display = 'block';
    var t = btn.querySelector('.btn-text');
    if(t) t.textContent = 'Demo Loaded';
    wrap.scrollIntoView({behavior:'smooth', block:'start'});
  });
})();


// Reading progress bar
(function(){
  var bar = document.getElementById('readingProgress');
  if(!bar) return;
  function update(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + '%';
  }
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();
})();
