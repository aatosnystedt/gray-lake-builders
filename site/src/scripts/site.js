/* The sticky header, the mobile nav panel and the measurement behind the hero's photo/white
   seam. Plain DOM work against the static markup; runs once on load. */

/* Sticky header: flips `is-stuck` once the page has moved. Going back takes a
   smaller scroll position than leaving, so it can't flicker on the line. */
function mountStickyHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const update = () => {
    const stuck = header.classList.contains('is-stuck');
    header.classList.toggle('is-stuck', window.scrollY > (stuck ? 4 : 16));
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* Mobile nav panel.
   The desktop bar and the mobile panel share one set of links, so the only
   state here is an `is-nav-open` class on <body> and `is-expanded` on the two
   items that have submenus. All motion lives in CSS. */
function mountNav() {
  const body = document.body;
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  const OPEN = 'is-nav-open';
  const mq = window.matchMedia('(max-width: 1040px)');

  const collapseAll = () => {
    nav.querySelectorAll('.is-expanded').forEach((i) => i.classList.remove('is-expanded'));
  };

  const setOpen = (open) => {
    body.classList.toggle(OPEN, open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // stop the page scrolling behind the panel
    body.style.overflow = open ? 'hidden' : '';
    if (!open) collapseAll();
  };

  toggle.addEventListener('click', () => setOpen(!body.classList.contains(OPEN)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains(OPEN)) {
      setOpen(false);
      toggle.focus();
    }
  });

  // In the panel a submenu parent expands in place rather than following its
  // href -- there is no hover on touch. The desktop bar is untouched.
  nav.querySelectorAll('.nav__item--menu > .nav__link').forEach((link) =>
    link.addEventListener('click', (e) => {
      if (!mq.matches) return;
      e.preventDefault();
      link.parentElement.classList.toggle('is-expanded');
    })
  );

  nav
    .querySelectorAll('.nav__menu-link, .nav__item:not(.nav__item--menu) .nav__link')
    .forEach((link) => link.addEventListener('click', () => setOpen(false)));

  // resizing up to the desktop bar clears any mobile state
  mq.addEventListener('change', (e) => {
    if (!e.matches) setOpen(false);
  });
}

/* Where the hero photo ends on mobile.
   The stacked layout puts the form under the copy and the owner photo, so the
   cut line depends on how that copy wraps -- CSS can't see it from an
   absolutely positioned backdrop. Publish it as `--hero-cut` on .hero; the
   mobile query is the only thing that reads it. */
function mountHeroCut() {
  const hero = document.querySelector('.hero');
  const card = document.querySelector('.card');
  if (!hero || !card) return;

  const update = () => {
    const overlap = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-overlap')) || 0;
    const cut = card.getBoundingClientRect().top - hero.getBoundingClientRect().top + overlap;
    hero.style.setProperty('--hero-cut', Math.round(cut) + 'px');
  };

  update();
  // the webfonts land after first paint and reflow the headline under the card
  if (document.fonts) document.fonts.ready.then(update);
  // watch the card too -- it is the element whose position we actually track
  const ro = new ResizeObserver(update);
  ro.observe(hero);
  ro.observe(card);
  window.addEventListener('resize', update);
}

mountStickyHeader();
mountNav();
mountHeroCut();
