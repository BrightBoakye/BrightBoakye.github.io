// Hero clips and GIFs: move only when allowed, and always have a pause button.
import { moving } from './env.js';

export default () => document.querySelectorAll('.hero-visual').forEach((hero) => {
  const button = hero.querySelector('.hero-pause');
  if (!button) return;
  const clip = hero.querySelector('.hero-clip');
  const gif = hero.querySelector('.hero-gif');
  let playing = false;
  const set = (want) => {
    playing = want;
    if (clip) { if (want) clip.play().catch(() => {}); else clip.pause(); }
    if (gif) gif.src = want ? gif.dataset.gif : gif.dataset.still;
    button.textContent = want ? 'pause' : 'play';
  };
  button.hidden = false;
  button.addEventListener('click', () => set(!playing));
  document.addEventListener('fx:change', () => set(moving()));
  set(moving());
});
