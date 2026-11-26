/* اسکریپت مشترک همه صفحه‌ها: منوی کشویی + اتصال اطلاعات تماس از config.js */
(function () {
  'use strict';

  /* ---------- منوی کشویی ---------- */
  var openBtn = document.getElementById('menu-open-btn');
  var closeBtn = document.getElementById('menu-close-btn');
  var drawer = document.getElementById('nav-drawer');
  var backdrop = document.getElementById('drawer-backdrop');

  function toggleDrawer(open) {
    if (!drawer || !backdrop) return;
    if (open) {
      drawer.classList.remove('-translate-x-full');
      backdrop.classList.remove('opacity-0', 'pointer-events-none');
      backdrop.classList.add('opacity-100');
    } else {
      drawer.classList.add('-translate-x-full');
      backdrop.classList.add('opacity-0', 'pointer-events-none');
      backdrop.classList.remove('opacity-100');
    }
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (openBtn) openBtn.addEventListener('click', function () { toggleDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { toggleDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { toggleDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleDrawer(false); });

  /* ---------- اطلاعات تماس ---------- */
  var cfg = window.SITE_CONFIG || {};
  function val(k) { return (cfg[k] || '').toString().trim(); }
  var makeHref = {
    phone: function (v) { return 'tel:' + v.replace(/[^\d+]/g, ''); },
    whatsapp: function (v) { return 'https://wa.me/' + v.replace(/\D/g, ''); },
    telegram: function (v) { return 'https://t.me/' + v.replace(/^@/, ''); },
    instagram: function (v) { return 'https://instagram.com/' + v.replace(/^@/, ''); },
    email: function (v) { return 'mailto:' + v; }
  };

  document.querySelectorAll('[data-contact-link]').forEach(function (el) {
    var key = el.getAttribute('data-contact-link');
    var v = val(key);
    var target = el.closest('[data-contact-card]') || el;
    if (!v || !makeHref[key]) { target.classList.add('hidden'); return; }
    el.setAttribute('href', makeHref[key](v));
    if (key !== 'phone' && key !== 'email') {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });

  document.querySelectorAll('[data-contact-text]').forEach(function (el) {
    var v = val(el.getAttribute('data-contact-text'));
    if (v) el.textContent = v; else el.classList.add('hidden');
  });

  /* گروه‌هایی که همه موارد داخلشان خالی است پنهان شوند */
  document.querySelectorAll('[data-contact-group]').forEach(function (g) {
    var items = g.querySelectorAll('[data-contact-link], [data-contact-text]');
    var visible = Array.prototype.some.call(items, function (i) {
      return !i.classList.contains('hidden');
    });
    if (items.length && !visible) g.classList.add('hidden');
  });

  /* بخش «مسیرهای گفتگو» اگر هیچ کارتی نداشت پنهان شود */
  var firstCard = document.querySelector('[data-contact-card]');
  if (firstCard) {
    var section = firstCard.closest('section');
    var cards = section ? section.querySelectorAll('[data-contact-card]') : [];
    var anyVisible = Array.prototype.some.call(cards, function (c) {
      return !c.classList.contains('hidden');
    });
    if (section && !anyVisible) section.classList.add('hidden');
  }
})();
