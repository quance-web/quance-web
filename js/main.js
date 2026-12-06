/* ==========================================================================
   QUANCE — global scripts
   Language switching · navigation · reveal animations · contact form
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'quance-lang';
  var lang = readLang();

  function readLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'en';
    } catch (e) {
      return 'en';
    }
  }

  /* ---- Language switching ---- */
  function applyLang(next) {
    lang = next === 'zh' ? 'zh' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }

    var isZh = lang === 'zh';
    var html = document.documentElement;
    html.setAttribute('lang', isZh ? 'zh-CN' : 'en');

    // Visible text: English lives in the HTML (SEO-friendly); Chinese in data-zh
    // Cache English innerHTML (preserves inline markup like <em>) on first run.
    var texts = document.querySelectorAll('[data-zh]');
    for (var i = 0; i < texts.length; i++) {
      var el = texts[i];
      if (!el.dataset.en) el.dataset.en = el.innerHTML;
      if (isZh) el.textContent = el.dataset.zh;
      else el.innerHTML = el.dataset.en;
    }

    // Placeholders
    var phs = document.querySelectorAll('[data-zh-ph]');
    for (var j = 0; j < phs.length; j++) {
      var p = phs[j];
      if (!p.dataset.enPh) p.dataset.enPh = p.getAttribute('placeholder') || '';
      p.setAttribute('placeholder', isZh ? p.dataset.zhPh : p.dataset.enPh);
    }

    // <title> and meta description
    var titleEl = document.querySelector('title');
    if (titleEl) {
      if (!titleEl.dataset.en) titleEl.dataset.en = titleEl.textContent;
      titleEl.textContent = isZh && html.dataset.titleZh ? html.dataset.titleZh : titleEl.dataset.en;
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (!metaDesc.dataset.en) metaDesc.dataset.en = metaDesc.getAttribute('content');
      metaDesc.setAttribute('content', isZh && html.dataset.descZh ? html.dataset.descZh : metaDesc.dataset.en);
    }

    // Toggle button state
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var k = 0; k < btns.length; k++) {
      var b = btns[k];
      var active = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    }
  }

  var langBtns = document.querySelectorAll('[data-lang-btn]');
  for (var x = 0; x < langBtns.length; x++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-btn'));
      });
    })(langBtns[x]);
  }

  /* ---- Mobile navigation ---- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navLinks = document.querySelector('[data-nav]');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close when a link is tapped
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Footer year ---- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Contact form → opens the visitor's email client (no backend) ---- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get('name') || '').toString().trim();
      var email = (fd.get('email') || '').toString().trim();
      var message = (fd.get('message') || '').toString().trim();
      var recipient = form.getAttribute('data-recipient') || '';

      if (!recipient) {
        window.alert('Contact email not configured yet. Please update data-recipient on the form.');
        return;
      }
      var subject = 'Website inquiry from ' + (name || 'a visitor');
      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      window.location.href =
        'mailto:' + recipient +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }

  /* ---- Apply saved language on load ---- */
  applyLang(lang);
})();
