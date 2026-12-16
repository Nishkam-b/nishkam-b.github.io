// Shared by every page: theme, menu, footer year.
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('csl_theme', root.dataset.theme); } catch (e) {}
  });

  var btn = document.getElementById('menuBtn'), menu = document.getElementById('menu'), t;
  function setMenu(open) {
    if (!btn || !menu) return;
    clearTimeout(t);
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('open', open);
    if (open) { menu.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('on'); }); }); }
    else { menu.classList.remove('on'); t = setTimeout(function () { menu.hidden = true; }, 320); }
    document.body.classList.toggle('menu-open', open);
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a') || e.target === menu) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); } });
    addEventListener('resize', function () { if (innerWidth > 940) setMenu(false); });
  }
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
