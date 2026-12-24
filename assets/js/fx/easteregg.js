// Easter egg: the Konami code, or "sudo hire bright" in the palette.
import { moving } from './env.js';
import { open, showContact } from './palette.js';

const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

// A short burst of neon squares from the middle of the screen
const burst = (host) => {
  const canvas = Object.assign(document.createElement('canvas'), { className: 'egg', width: innerWidth, height: innerHeight });
  canvas.setAttribute('aria-hidden', 'true');
  const c = canvas.getContext('2d');
  const colours = ['#00f0ff', '#ff2a6d', '#f5f500'];
  const bits = Array.from({ length: innerWidth < 700 ? 50 : 130 }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 150 + Math.random() * 650;
    return { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed, size: 4 + Math.random() * 9, colour: colours[i % 3] };
  });
  host.append(canvas);
  if (canvas.showPopover) { canvas.popover = 'manual'; canvas.showPopover(); } // in front of the palette
  let began;
  const step = (now) => {
    began ??= now;
    const t = (now - began) / 1400;
    if (t >= 1) { canvas.remove(); return; }
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.globalAlpha = 1 - t;
    const far = 1 - (1 - t) ** 3;
    bits.forEach((b) => {
      c.fillStyle = b.colour;
      c.fillRect(Math.round((canvas.width / 2 + b.x * far) / 4) * 4, Math.round((canvas.height / 2 + b.y * far + 160 * t * t) / 4) * 4, b.size, b.size);
    });
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

export const celebrate = () => {
  const out = document.querySelector('.palette-out');
  if (!out) return;
  open();
  out.append(Object.assign(document.createElement('p'), { className: 'good', textContent: 'Access granted. Excellent choice. Here is how to reach me:' }));
  showContact();
  out.scrollTop = out.scrollHeight;
  if (moving()) burst(document.body);
};

export default () => {
  let step = 0;
  document.addEventListener('keydown', (e) => {
    step = e.key === code[step] || e.key.toLowerCase() === code[step] ? step + 1 : Number(e.key === code[0]);
    if (step === code.length) { step = 0; celebrate(); }
  });
};
