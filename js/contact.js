/* ارسال فرم تماس — به آدرس formEndpoint در js/config.js ارسال می‌شود */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;
  var btn = document.getElementById('submit-btn');
  var ok = document.getElementById('form-success-banner');
  var err = document.getElementById('form-error-banner');
  var errText = document.getElementById('form-error-text');
  var original = btn.innerHTML;

  function showError(msg) {
    errText.textContent = msg;
    err.classList.remove('hidden');
    ok.classList.add('hidden');
  }
  function resetButton() {
    btn.disabled = false;
    btn.classList.remove('opacity-75');
    btn.innerHTML = original;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.classList.add('hidden');
    ok.classList.add('hidden');

    var endpoint = ((window.SITE_CONFIG || {}).formEndpoint || '').trim();
    if (!endpoint) {
      showError('ارسال فرم هنوز فعال نشده است. لطفاً از راه‌های ارتباطی دیگر استفاده کنید.');
      return;
    }

    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });

    btn.disabled = true;
    btn.classList.add('opacity-75');
    btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[20px]">progress_activity</span><span>در حال ارسال...</span>';

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); })
      .then(function () {
        btn.innerHTML = '<span>پیام ارسال شد</span><span class="material-symbols-outlined text-[20px]">check</span>';
        ok.classList.remove('hidden');
        form.reset();
        setTimeout(resetButton, 4000);
      })
      .catch(function () {
        resetButton();
        showError('ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.');
      });
  });
})();
