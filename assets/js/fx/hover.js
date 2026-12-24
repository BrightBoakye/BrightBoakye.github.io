// Quick text scramble when the mouse enters a link. Monospace text only, so nothing moves.
import { moving } from './env.js';

const targets = '.menu a, .section-head a, .card-title a, .filter a, .venture-rows a, .palette-keys button';
const glyphs = '<>/\\[]{}=+*#01';
const busy = new WeakSet();

export default () => {
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || !moving()) return;
    const el = e.target.closest?.(targets);
    const node = el?.firstChild;
    if (!el || el.contains(e.relatedTarget) || busy.has(el) || el.childNodes.length !== 1 || node.nodeType !== 3) return;
    const text = node.data;
    busy.add(el);
    let began;
    const step = (now) => {
      began ??= now;
      const done = Math.min(1, (now - began) / 280);
      const fixed = Math.floor(done * text.length);
      node.data = done === 1 ? text : text.slice(0, fixed)
        + text.slice(fixed).replace(/\S/g, () => glyphs[Math.floor(Math.random() * glyphs.length)]);
      if (done < 1) requestAnimationFrame(step); else busy.delete(el);
    };
    requestAnimationFrame(step);
  });
};
