/* Why choose us: each icon draws itself once, when its card scrolls into view.
   The icons are only hidden once this has armed them. */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function initWhy(list) {
  if (reduced.matches || !('IntersectionObserver' in window)) return;

  // real lengths rather than pathLength, so round caps can be pushed out of sight
  list.querySelectorAll('.why-icon path').forEach((path) => {
    path.style.setProperty('--len', `${Math.ceil(path.getTotalLength()) + 1}px`);
  });
  list.classList.add('is-armed');

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      // or already above the screen, after a jump or a restored scroll
      if (!isIntersecting && boundingClientRect.top > 0) continue;
      target.classList.add('is-in');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  list.querySelectorAll('.promise').forEach((card) => observer.observe(card));
}

document.querySelectorAll('[data-why]').forEach(initWhy);
