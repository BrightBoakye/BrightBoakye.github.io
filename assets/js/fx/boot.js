// Boot sequence: the animation itself is CSS. This lets a key, click or tap skip it.
import { root } from './env.js';

export default () => {
  const screen = document.querySelector('.boot');
  if (!screen || !root.classList.contains('booting')) return;
  const events = ['keydown', 'pointerdown'];
  const finish = () => {
    if (!root.classList.contains('booting')) return;
    root.classList.remove('booting');
    events.forEach((name) => document.removeEventListener(name, finish));
    document.dispatchEvent(new Event('boot:done'));
  };
  events.forEach((name) => document.addEventListener(name, finish));
  screen.addEventListener('animationend', (e) => { if (e.target === screen) finish(); });
  setTimeout(finish, 1600);
};
