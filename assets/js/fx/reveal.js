// Sections appear while scrolling. Only parts below the first screen are hidden, and never post text.
import { moving } from './env.js';

export default () => {
  if (!moving() || !('IntersectionObserver' in window)) return;
  const fold = window.innerHeight;
  const parts = [...document.querySelectorAll('#main section:not(.profile-header), #main .card-list > li, .hero-visual')]
    .filter((el) => !el.closest('.post-single') && el.getBoundingClientRect().top > fold)
    .filter((el, i, all) => !all.some((other) => other !== el && other.contains(el)));
  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    watch.unobserve(entry.target);
    entry.target.classList.add('in');
    setTimeout(() => entry.target.classList.remove('reveal', 'in'), 700);
  }), { rootMargin: '0px 0px -8% 0px' });
  parts.forEach((el) => { el.classList.add('reveal'); watch.observe(el); });
};
