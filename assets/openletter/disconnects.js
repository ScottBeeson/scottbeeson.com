'use strict';

(() => {
  const board = document.getElementById('gap-board');
  const links = [...board.querySelectorAll('[data-gap]')];
  const panels = [...board.querySelectorAll('.gap-panel')];
  const fromHash = links.find(link => link.hash === window.location.hash);
  let selected = fromHash?.dataset.gap || 'widgets';

  function select(id, focus = false) {
    selected = id;
    links.forEach(link => {
      if (link.dataset.gap === selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    panels.forEach(panel => { panel.hidden = panel.id !== `gap-${selected}`; });
    if (focus) document.getElementById(`gap-${selected}`).focus({ preventScroll: true });
  }

  board.classList.add('is-enhanced');
  select(selected);
  links.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    select(link.dataset.gap, true);
    if (matchMedia('(max-width: 760px)').matches) {
      document.getElementById(`gap-${selected}`).scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }));
  window.addEventListener('hashchange', () => {
    const link = links.find(item => item.hash === window.location.hash);
    if (link) select(link.dataset.gap);
  });
})();
