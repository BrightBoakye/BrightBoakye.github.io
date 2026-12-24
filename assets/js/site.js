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

// Hero clips play only for visitors who have not asked for reduced motion
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const syncClips = () => document.querySelectorAll('video.js-loop').forEach((clip) => {
  if (reduced.matches) clip.pause();
  else clip.play().catch(() => {});
});
syncClips();
reduced.addEventListener('change', syncClips);
