// Runs before the page paints: saved colour mode, motion setting and boot sequence.
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = null;
  try { store = window.localStorage; store.getItem('fx'); } catch (e) { store = null; }
  root.classList.add('js');
  if (store && store.getItem('pref-theme') === 'light') root.dataset.theme = 'light';
  if (!reduced && !(store && store.getItem('fx') === 'off')) root.classList.add('fx');
  // First visit only. Without storage it would play every time, so it is left out.
  var boot = (' ' + root.dataset.fx + ' ').indexOf(' boot ') > -1;
  if (boot && store && root.hasAttribute('data-home') && root.classList.contains('fx') && !store.getItem('booted')) {
    try { store.setItem('booted', '1'); root.classList.add('booting'); } catch (e) { /* storage full */ }
  }
})();
