// Grid lights up near the mouse. Not used on touch screens.
import { moving } from './env.js';

export default () => {
  const light = document.querySelector('.fx-light');
  if (!light || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let x = 0;
  let y = 0;
  let queued = false;
  const draw = () => {
    queued = false;
    light.style.setProperty('--mx', `${x}px`);
    light.style.setProperty('--my', `${y}px`);
    light.classList.toggle('on', moving());
  };
  document.addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(draw); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => light.classList.remove('on'));
  document.addEventListener('fx:change', draw);
};
