// Runs in <head> so the saved theme is applied before the page paints.
(function () {
  var t = 'dark';
  try { t = localStorage.getItem('theme') || 'dark'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.classList.add('js');
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('.theme-btn'); if (!b) return;
    var label = function () { var d = document.documentElement.dataset.theme === 'dark'; var s = d ? 'Switch to light mode' : 'Switch to dark mode'; b.setAttribute('aria-label', s); b.title = s; };
    label();
    b.addEventListener('click', function () {
      var n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', n);
      try { localStorage.setItem('theme', n); } catch (e) {}
      label();
    });
  });
})();
