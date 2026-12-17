// Light/dark toggle shared with nishtek.in (same storage key), current-page nav marker, footer year.
(function () {
  var root = document.documentElement, btn = document.getElementById('themeBtn');
  if (btn) btn.addEventListener('click', function () {
    var cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('nb_theme', next); } catch (e) {}
  });
  var menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('menu');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = open ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  function mark() {
    var page = document.body.dataset.page || (location.hash.replace('#', '').split('=')[0]) || 'home';
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.toggleAttribute('aria-current', a.dataset.nav === page); if (a.dataset.nav === page) a.setAttribute('aria-current', 'page'); });
  }
  mark(); window.addEventListener('hashchange', mark);
})();
