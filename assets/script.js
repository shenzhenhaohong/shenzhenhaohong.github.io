/* ============================================================
   Shenzhen Haohong — Compliance Site Scripts
   Vanilla JS, zero dependencies.
   ============================================================ */
(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    // 1) Mobile navigation toggle
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
      });
      // Close menu after clicking any link
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // 2) Highlight current page in nav
    var current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a[data-page]').forEach(function (link) {
      if (link.getAttribute('data-page') === current) {
        link.classList.add('active');
      }
    });

    // 3) Table of contents scroll-spy (doc pages only)
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    if (tocLinks.length) {
      var targets = tocLinks
        .map(function (link) {
          var id = link.getAttribute('href').slice(1);
          return document.getElementById(id);
        })
        .filter(Boolean);

      if ('IntersectionObserver' in window && targets.length) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.id;
              tocLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
              });
            }
          });
        }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
        targets.forEach(function (t) { observer.observe(t); });
      }
    }

    // 4) Set current year in footer
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
