// Tema claro / oscuro con la paleta de IATI Mobile.
// Un solo botón: 🌙 pasa a oscuro, ☀️ pasa a claro. Hasta que se pulsa, sigue al dispositivo.
// Se carga en <head> para que la página no parpadee al abrirse.
(function () {
  var KEY = 'theme';
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var labels = { dark: 'Cambiar a modo oscuro', light: 'Cambiar a modo claro' };
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() { var s = saved(); return s === 'dark' || s === 'light' ? s : (mq.matches ? 'dark' : 'light'); }
  function apply() {
    var t = current();
    document.documentElement.dataset.theme = t;
    document.querySelectorAll('.theme-switch').forEach(function (b) {
      var dark = t === 'dark';
      b.textContent = dark ? '☀️' : '🌙';
      b.title = dark ? labels.light : labels.dark;
      b.setAttribute('aria-label', b.title);
    });
  }
  apply();
  // La página de invitados lo traduce al idioma elegido.
  window.themeLabels = function (l) { labels = l; apply(); };
  if (mq.addEventListener) mq.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.theme-switch').forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem(KEY, current() === 'dark' ? 'light' : 'dark'); } catch (e) {}
        apply();
      });
    });
    apply();
  });
})();
