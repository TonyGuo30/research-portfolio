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

  function select(index, swipeDirection) {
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
    const direction = swipeDirection || (index > previous ? 1 : -1);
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
    button.dataset.title = panels[i].querySelector('h2').textContent;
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
  addFolioGestures(folio, direction => select((current+direction+panels.length)%panels.length,direction));
  revealProjects();
  select(0);
}

function addFolioGestures(folio, move) {
  const stack = folio.querySelector('.folio-stack');
  const panels = folio.querySelector('.folio-panels');
  let start;
  panels.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !event.target.closest('.film-track,button,input') ? event.touches[0] : null;
  }, {passive:true});
  panels.addEventListener('touchcancel', () => { start = null; });
  panels.addEventListener('touchend', event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < Math.max(42, Math.abs(dy)*1.6)) return;
    if (event.cancelable) event.preventDefault();
    move(dx < 0 ? 1 : -1);
  }, {passive:false});

  // Keep the typeset page flat. Only the sheets behind it follow the pointer.
  folio.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced()) return;
    const rect = folio.getBoundingClientRect();
    const x = (event.clientX - rect.left)/rect.width - .5;
    const y = (event.clientY - rect.top)/rect.height - .5;
    stack.style.setProperty('--lean', `${x*6}deg`);
    stack.style.setProperty('--lift', `${y*18}px`);
  });
  folio.addEventListener('pointerleave', () => {
    stack.style.removeProperty('--lean');
    stack.style.removeProperty('--lift');
  });
}

function revealProjects() {
  if (!window.IntersectionObserver || reduced()) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced() || target.contains(document.activeElement) || location.hash === '#'+target.id) continue;
      target.querySelectorAll('.project-visual,.project-summary').forEach((part,i) => {
        part.animate([{opacity:.25, translate:'0 18px'},{opacity:1,translate:'none'}],
          {duration:500, delay:90*i, easing:'cubic-bezier(.2,.7,.2,1)', fill:'backwards'});
      });
    }
  },{rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.project-row').forEach(row => observer.observe(row));
}
