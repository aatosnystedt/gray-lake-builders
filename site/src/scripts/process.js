/* Process accordion: one step open at a time. The markup ships with every step
   open, so nothing is hidden if this never runs. */

function initProcess(root) {
  const steps = [...root.querySelectorAll('[data-step]')].map((el) => ({
    el,
    button: el.querySelector('button'),
    panel: el.querySelector('.step__panel'),
  }));

  function open(target) {
    for (const step of steps) {
      const on = step === target;
      step.el.classList.toggle('is-open', on);
      step.button.setAttribute('aria-expanded', String(on));
      step.panel.inert = !on;
    }
  }

  for (const step of steps) {
    step.button.addEventListener('click', () => open(step.el.classList.contains('is-open') ? null : step));
  }

  root.classList.add('is-live');
  open(steps[0]);
}

document.querySelectorAll('[data-process]').forEach(initProcess);
