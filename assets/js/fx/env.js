// Shared helpers: which effects are on, and whether things may move.
export const root = document.documentElement;
const enabled = new Set((root.dataset.fx || '').split(' '));
export const on = (name) => enabled.has(name);          // set in hugo.yaml
export const moving = () => root.classList.contains('fx'); // allowed for this visitor right now

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
export const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* not saved */ } };

const apply = (want) => {
  root.classList.toggle('fx', want && !reduced.matches);
  document.dispatchEvent(new Event('fx:change'));
};
// Returns a sentence that says what happened.
export const setMotion = (want) => {
  save('fx', want ? 'on' : 'off');
  apply(want);
  if (want && reduced.matches) return 'Your device asks for reduced motion, so effects stay off.';
  return want ? 'Motion is on.' : 'Motion is off.';
};
reduced.addEventListener('change', () => {
  let off = false;
  try { off = localStorage.getItem('fx') === 'off'; } catch (e) { /* no storage */ }
  apply(!off);
});
export const toggleTheme = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('pref-theme', root.dataset.theme);
  return `Switched to ${root.dataset.theme} mode.`;
};
