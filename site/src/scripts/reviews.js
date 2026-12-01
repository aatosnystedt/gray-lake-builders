/* Review slider: JB Construction's, with an endless loop.

   The list is rendered three times (copy, real, copy). The reader starts in
   the middle run; whenever the slider drifts into a copy it is moved back by
   exactly one run, which shows the same cards in the same place. Copies are
   hidden from assistive tech and the tab order but still take clicks. */

function initSlider(slider) {
  const track = slider.querySelector("[data-track]");
  const prev = slider.querySelector("[data-prev]");
  const next = slider.querySelector("[data-next]");
  const dots = slider.querySelector("[data-dots]");
  const count = slider.querySelector("[data-count]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const real = Array.from(track.children);
  const n = real.length;
  if (!n) return;

  function copyOf(card) {
    const copy = card.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    copy.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
    copy.querySelectorAll("button").forEach((button) => {
      button.tabIndex = -1;
      button.removeAttribute("aria-controls");
      // focus must not land inside aria-hidden content
      button.addEventListener("mousedown", (event) => event.preventDefault());
    });
    return copy;
  }

  const before = real.map(copyOf);
  const after = real.map(copyOf);
  track.prepend(...before);
  track.append(...after);
  const cards = [...before, ...real, ...after];

  const wrap = (i) => ((i % n) + n) % n;

  // Positions count from the first copy, so the real run is n to 2n - 1.
  let step = 1;
  let at = n;
  let placed = false;

  const position = () => Math.round(track.scrollLeft / step);

  // Buttons animate scrollLeft themselves: mobile browsers often drop a
  // smooth scrollTo on a snapping track (or one still coasting from a
  // swipe), so taps seemed to do nothing. Snapping is paused while it runs,
  // and repeat taps step on from the card we're already heading to.
  let pending = null;
  let anim = 0;

  function settled() {
    cancelAnimationFrame(anim);
    pending = null;
    track.style.removeProperty("scroll-snap-type");
    recenter();
    update();
  }

  // Back into the real run, without a visible move.
  function recenter() {
    const current = position();
    const shift = Math.floor(current / n) - 1;
    if (shift) track.scrollLeft -= shift * n * step;
    at = current - shift * n;
  }

  function goTo(target) {
    cancelAnimationFrame(anim);
    track.style.scrollSnapType = "none";

    const shift = Math.floor(target / n) - 1;
    if (shift) {
      track.scrollLeft -= shift * n * step;
      target -= shift * n;
    }
    pending = target;
    update();

    const from = track.scrollLeft;
    const to = target * step;
    const duration = reduceMotion.matches ? 0 : 380;
    const start = performance.now();
    const frame = (now) => {
      const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
      track.scrollLeft = from + (to - from) * (1 - Math.pow(1 - t, 3));
      if (t < 1) anim = requestAnimationFrame(frame);
      else settled();
    };
    anim = requestAnimationFrame(frame);
  }

  function update() {
    const index = wrap(pending ?? position());
    dots.querySelectorAll("button").forEach((dot, i) => {
      dot.setAttribute("aria-current", String(i === index));
    });
    count.textContent = `${index + 1} / ${n}`;
  }

  dots.replaceChildren(
    ...real.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to review ${i + 1}`);
      dot.addEventListener("click", () => goTo(n + i));
      return dot;
    }),
  );

  function measure() {
    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap) || 0;
    const edge = parseFloat(style.paddingLeft) || 0;
    const stepBefore = step;
    // sub-pixel card widths would add up over three runs
    step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;

    // Only offer "Read more" where the text actually runs past the clamp.
    slider.querySelectorAll("[data-body]").forEach((body) => {
      if (body.classList.contains("is-open")) return;
      const button = body.nextElementSibling;
      const overflows = body.scrollHeight > body.clientHeight + 1;
      body.classList.toggle("is-clamped", overflows);
      button.hidden = !overflows;
    });

    slider.style.removeProperty("--card-h");
    const closed = cards.filter((card) => !card.querySelector(".is-open"));
    const tallest = Math.max(0, ...closed.map((card) => card.offsetHeight));
    slider.style.setProperty("--card-h", `${tallest}px`);

    // Where the side margin is wide enough, start one card in: the list is
    // ordered with the strongest review second.
    if (!placed) {
      placed = true;
      at = n + (edge > gap * 2 ? 1 : 0);
      track.scrollLeft = at * step;
    } else if (pending === null && step !== stepBefore) {
      track.scrollLeft = at * step;   // keep the same card through a resize
    }

    update();
  }

  prev.addEventListener("click", () => goTo((pending ?? position()) - 1));
  next.addEventListener("click", () => goTo((pending ?? position()) + 1));

  // A finger on the track takes over from any button-driven scroll, and the
  // jump back to the real run waits until it has let go and coasting is over.
  let touching = false;
  let idle = 0;

  function whenIdle() {
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (touching || pending !== null) return;
      recenter();
      update();
    }, 140);
  }

  track.addEventListener("touchstart", () => {
    touching = true;
    if (pending !== null) {
      cancelAnimationFrame(anim);
      pending = null;
      track.style.removeProperty("scroll-snap-type");
    }
  }, { passive: true });
  for (const type of ["touchend", "touchcancel"]) {
    track.addEventListener(type, () => { touching = false; whenIdle(); }, { passive: true });
  }

  let frame = 0;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
      whenIdle();
    },
    { passive: true },
  );

  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo((pending ?? position()) + (event.key === "ArrowLeft" ? -1 : 1));
  });

  // Every copy of a review opens and closes together, so a wrap can't show a
  // card in a different state from the one just left.
  cards.forEach((card, i) => {
    card.querySelector("[data-more]").addEventListener("click", () => {
      const open = !card.querySelector("[data-body]").classList.contains("is-open");
      for (const twin of [before, real, after].map((run) => run[i % n])) {
        twin.querySelector("[data-body]").classList.toggle("is-open", open);
        const button = twin.querySelector("[data-more]");
        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? "Read less" : "Read more";
      }

      // Closing a long review pulls the page up underneath the reader. If
      // the card's top has gone off screen, bring it back.
      if (!open) {
        const top = card.getBoundingClientRect().top;
        // the sticky header covers the top of the screen; html's scroll padding clears it
        const clear = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 16;
        if (top < clear) window.scrollBy({ top: top - clear, behavior: "instant" });
      }
    });
  });

  new ResizeObserver(() => measure()).observe(track);
  document.fonts.ready.then(measure);
}

document.querySelectorAll("[data-slider]").forEach(initSlider);
