// Colour mode button, motion button and copy buttons on code blocks.
import { moving, setMotion, toggleTheme } from './env.js';

export default () => {
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  const motion = document.getElementById('motion-toggle');
  if (motion) {
    const label = () => { motion.textContent = `motion: ${moving() ? 'on' : 'off'}`; };
    motion.addEventListener('click', () => { motion.title = setMotion(!moving()); });
    document.addEventListener('fx:change', label);
    label();
  }

  if (!navigator.clipboard) return;
  document.querySelectorAll('.post-content pre > code').forEach((code) => {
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
};
