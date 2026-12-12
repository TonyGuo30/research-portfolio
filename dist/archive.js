const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initializeArchive() {
  const folio = document.querySelector('.research-folio');
  if (!folio) return;
  const buttons = [...folio.querySelectorAll('[data-folio]')];
  const panels = [...folio.querySelectorAll('[data-folio-panel]')];
  const topics = [...document.querySelectorAll('.hero-agenda li')];
  const paper = folio.querySelector('.folio-paper');
  folio.querySelector('.folio-panels').classList.add('is-stacked');
  let current = -1;
  let turn;
  let timer;

  function select(index) {
    clearTimeout(timer);
    if (index === current || !panels[index]) return;
    const previous = current;
    current = index;
    const id = panels[index].dataset.project;
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    panels.forEach((panel,i) => {
      panel.hidden = false;
      panel.inert = i !== index;
      panel.classList.toggle('is-inactive', i !== index);
    });
    for (const topic of topics) {
      const active = topic.querySelector(`[data-preview="${id}"]`);
      topic.classList.toggle('is-active', Boolean(active));
      topic.querySelector('button').setAttribute('aria-pressed', String(Boolean(active)));
      topic.querySelectorAll('a').forEach(link => link.classList.toggle('is-preview', link === active));
    }
    document.dispatchEvent(new CustomEvent('portfolio:folio'));
    if (previous < 0 || reduced()) return;
    turn?.cancel();
    const direction = index > previous ? 1 : -1;
    turn = paper.animate([
      {transform: `translateX(${direction*10}px) rotateY(${direction*12}deg) rotateZ(${direction}deg)`, opacity: .65},
      {transform:'none',opacity:1}
    ], {duration:380,easing:'cubic-bezier(.18,.8,.24,1)'});
  }

  for (const topic of topics) {
    const label = topic.querySelector('.agenda-theme');
    const button = document.createElement('button');
    button.className = label.className;
    button.textContent = label.textContent;
    button.type = 'button';
    label.replaceWith(button);
    const links = [...topic.querySelectorAll('[data-preview]')];
    const indices = links.map(link => panels.findIndex(panel => panel.dataset.project === link.dataset.preview));
    const next = () => select(indices[(indices.indexOf(current)+1) % indices.length]);
    button.setAttribute('aria-label', `Preview projects in ${button.textContent}`);
    button.addEventListener('click', () => {
      next();
      if (matchMedia('(max-width:760px)').matches) {
        folio.scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'});
      }
    });
    topic.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || folio.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return;
      timer = setTimeout(() => {
        if (!indices.includes(current)) select(indices[0]);
        if (indices.length > 1 && !reduced()) timer = setTimeout(next, 2400);
      }, 160);
    });
    topic.addEventListener('pointerleave', () => clearTimeout(timer));
    links.forEach((link,i) => {
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') select(indices[i]);
      });
      link.addEventListener('focus', () => select(indices[i]));
    });
  }
  buttons.forEach((button,i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length-1 :
        (i + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      select(next);
      buttons[next].focus();
    });
  });
  select(0);
}
