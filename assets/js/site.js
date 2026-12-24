// Dark/light toggle
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('pref-theme', next); } catch (e) { /* not saved */ }
});

// Copy buttons on code blocks
document.querySelectorAll('.post-content pre > code').forEach((code) => {
  if (!navigator.clipboard) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-code';
  button.textContent = 'copy';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'copied';
    } catch (e) {
      button.textContent = 'copy failed';
    }
    setTimeout(() => { button.textContent = 'copy'; }, 2000);
  });
  (code.closest('.highlight') || code.parentNode).appendChild(button);
});

// Hero pictures: clips and GIFs move only for visitors who have not asked for
// reduced motion, and everyone gets a pause button.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.hud').forEach((hud) => {
  const button = hud.querySelector('.hud-pause');
  if (!button) return;
  const clip = hud.querySelector('video.js-loop');
  const gif = hud.querySelector('img.js-gif');
  let playing = false;
  const set = (on) => {
    playing = on;
    if (clip) { if (on) clip.play().catch(() => {}); else clip.pause(); }
    if (gif) gif.src = on ? gif.dataset.gif : gif.dataset.still;
    button.textContent = on ? 'pause' : 'play';
  };
  button.hidden = false;
  button.addEventListener('click', () => set(!playing));
  reduced.addEventListener('change', () => set(!reduced.matches));
  set(!reduced.matches);
});

// Pointer effects: a light that follows the mouse on cards, and a slight tilt on the frame
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.card, .hud').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      if (el.classList.contains('hud') && !reduced.matches) {
        el.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
        el.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
      }
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--tilt-x');
      el.style.removeProperty('--tilt-y');
    });
  });
}
