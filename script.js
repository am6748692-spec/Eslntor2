// Simple language toggle with dir (RTL/LTR) support and text swaps
(function () {
  const html = document.documentElement;
  const buttons = document.querySelectorAll('.lang-switch [data-lang]');

  function setActive(lang) {
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function applyLang(lang) {
    const isAr = lang === 'ar';
    html.lang = lang;
    html.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    // Swap text on elements with data-en/data-ar
    document.querySelectorAll('[data-en]').forEach((el) => {
      const txt = el.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (txt) el.textContent = txt;
    });

    // Persist
    try { localStorage.setItem('eslntor.lang', lang); } catch {}
    setActive(lang);
  }

  // Bind clicks
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  // Initialize
  const saved = (function () { try { return localStorage.getItem('eslntor.lang'); } catch { return null; } })();
  applyLang(saved === 'ar' ? 'ar' : 'en');
})();