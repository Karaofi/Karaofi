// Tema claro / oscuro con la paleta de IATI Mobile.
// Se carga en <head> para que la página no parpadee al abrirse.
(function () {
  var KEY = 'theme';                       // 'light' | 'dark' | 'auto'
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function pref() { try { return localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; } }
  function apply() {
    var p = pref();
    document.documentElement.dataset.theme = p === 'auto' ? (mq.matches ? 'dark' : 'light') : p;
    document.querySelectorAll('.theme-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.theme === p));
    });
  }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);

  var OPTIONS = [['light', '☀️', 'Modo claro'], ['auto', '🌗', 'Automático (como tu dispositivo)'], ['dark', '🌙', 'Modo oscuro']];
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.theme-switch').forEach(function (box) {
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', 'Tema');
      box.innerHTML = OPTIONS.map(function (o) {
        return '<button type="button" data-theme="' + o[0] + '" title="' + o[2] + '" aria-label="' + o[2] + '">' + o[1] + '</button>';
      }).join('');
      box.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-theme]');
        if (!b) return;
        try { localStorage.setItem(KEY, b.dataset.theme); } catch (err) {}
        apply();
      });
    });
    apply();
  });
})();
