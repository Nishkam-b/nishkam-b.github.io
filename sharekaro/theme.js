// Light/dark toggle shared with nishtek.in (same storage key), current-page nav marker, footer year.
(function () {
  var root = document.documentElement, btn = document.getElementById('themeBtn');
  if (btn) btn.addEventListener('click', function () {
    var cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('nb_theme', next); } catch (e) {}
  });
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  function mark() {
    var page = document.body.dataset.page || (location.hash.replace('#', '').split('=')[0]);
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.toggleAttribute('aria-current', a.dataset.nav === page); if (a.dataset.nav === page) a.setAttribute('aria-current', 'page'); });
  }
  mark(); window.addEventListener('hashchange', mark);
})();
