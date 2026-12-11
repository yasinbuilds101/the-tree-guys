/* The Tree Guys — minimal site JS: mobile menu, scroll reveal, enquiry form (mailto composer). */
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.site-header__burger');
  var menu = document.getElementById('mobile-menu');
  if (burger && menu) {
    var closeMenu = function () {
      menu.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-locked');
    };
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('menu-locked', open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Scroll reveal (staggered, reduced-motion safe) ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealed = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window && revealed.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealed.forEach(function (el) { io.observe(el); });
  } else {
    revealed.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Enquiry form → opens the visitor's email app with the enquiry prefilled.
     To switch to a hosted form backend later, see README.md ("Contact form setup"). ---------- */
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : '';
      };
      var name = val('name');
      var phone = val('phone');
      var email = val('email');
      var service = val('service');
      var location = val('location');
      var message = val('message');

      var subject = 'Quote request' + (service ? ': ' + service : '') + (location ? ' — ' + location : '') + (name ? ' — ' + name : '');
      var lines = [
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + email,
        'Service required: ' + service,
        'Location: ' + location,
        '',
        message
      ];
      var body = lines.join('\r\n');
      var mailto = 'mailto:thetreeguysnz@outlook.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      window.location.href = mailto;
      var note = document.getElementById('form-feedback');
      if (note) {
        note.hidden = false;
        note.textContent = 'Your email app should now open with your enquiry ready to send. If nothing happened, email thetreeguysnz@outlook.com or call 027 202 9795 directly.';
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();
})();
