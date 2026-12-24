// Types the tagline. Screen readers get the whole sentence straight away.
import { moving, root } from './env.js';

export default () => {
  const el = document.querySelector('.tagline-text');
  if (!el || !moving()) return;
  const text = el.textContent;
  const full = Object.assign(document.createElement('span'), { className: 'sr-only', textContent: text });
  const shown = document.createElement('span');
  const cursor = el.parentNode.querySelector('.cursor');
  const rest = Object.assign(document.createElement('span'), { className: 'type-rest', textContent: text });
  shown.setAttribute('aria-hidden', 'true');
  rest.setAttribute('aria-hidden', 'true');

  const end = () => {
    el.textContent = text;
    if (cursor) el.after(cursor);
  };
  const start = () => {
    el.classList.add('typed');
    el.replaceChildren(full, shown, rest); // the hidden rest keeps the line from jumping
    if (cursor) { cursor.style.setProperty('margin-right', '-.85em'); shown.after(cursor); }
    let began;
    const step = (now) => {
      began ??= now;
      const n = moving() ? Math.floor((now - began) / 28) : text.length;
      if (n >= text.length) { cursor?.style.removeProperty('margin-right'); end(); return; }
      shown.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (root.classList.contains('booting')) document.addEventListener('boot:done', start, { once: true });
  else start();
};
