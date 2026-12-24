// Runs before the page paints, so the saved colour mode never flashes.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (localStorage.getItem('pref-theme') === 'light') root.dataset.theme = 'light';
  } catch (e) { /* storage blocked: stay with the default */ }
})();
