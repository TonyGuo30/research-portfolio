// Phrases point at the same controls as the chart. Values stay in the paper data.
export const phrases = {
  parallax: {
    overview: {'trace an answer': ['demo-checkpoint', 0]},
    evidence: {'literature synthesis': 0, 'network analysis': 1}
  },
  enactivecanvas: {
    overview: {'more directions': ['participant-canvases', 0]},
    evidence: {'branched': ['participant-canvases', 0], 'grouped': ['participant-canvases', 1], 'connected ideas': ['participant-canvases', 2]}
  },
  'virt-lab': {
    overview: {'full system': 0, 'event scheduler': 3},
    evidence: {'full system': 0, 'event scheduling manager': 3, '20.67 victims': 3}
  },
  'prediction-to-execution': {
    overview: {'Llama 3.3 70B': 4},
    evidence: {'88.0%': 5, '97.0%': 2, '64.7%': 4, '96.0%': 1}
  },
  'hidden-in-plain-text': {
    overview: {'24.9% at baseline': 5},
    evidence: {'five content types': 5, 'hidden in spans': 0, 'zero-width characters': 4}
  },
  consentdiff: {
    overview: {'“Reject all”': 0},
    evidence: {'“Reject all”': 0, 'two steps or fewer': 1, 'default-off toggles': 2}
  }
};

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initializeNarrative(project, openDetail) {
  const section = document.getElementById('case-evidence');
  const chart = section.querySelector('.compare-plate,.evidence-explorer,.result-plate');
  const picker = chart?.querySelector('select');
  const options = chart?.querySelectorAll('.evidence-tabs button,.effect-plate .data-bar button');
  const links = [];
  function sync() {
    const current = picker ? picker.selectedIndex : [...options].findIndex(b=>b.matches('[aria-pressed=true]'));
    for (const link of links) link.classList.toggle('is-current', Number(link.dataset.row) === current);
  }
  function select(row, fromOverview) {
    if (picker) {
      picker.selectedIndex = row;
      picker.dispatchEvent(new Event('change', {bubbles:true}));
    } else options[row].click();
    const rect = chart.getBoundingClientRect();
    const inset = document.querySelector('.site-header').offsetHeight + document.querySelector('.case-toc').offsetHeight + 12;
    const scroll = rect.top < inset || rect.bottom > innerHeight;
    if (scroll) window.scrollBy({top:rect.top - inset,behavior:reduced()?'instant':'smooth'});
    if (fromOverview || scroll) (picker || options[row]).focus({preventScroll:true});
    const result = project.ablation ?
      [chart.querySelectorAll('.profile-bars strong')[row === 0 ? 0 : 1]] :
      chart.querySelectorAll('.profile-bars strong,.chart-panel:not([hidden]) strong,.result-plate:not(.effect-plate) strong,.data-bar:has([aria-pressed=true]) strong');
    if (!reduced()) result.forEach(value => value.animate(
      [{backgroundColor:'#e4d3f3'}, {backgroundColor:'transparent'}],
      {delay:scroll?320:0, duration:950}
    ));
  }

  const copy = phrases[project.id];
  if (!copy) return;
  for (const [paragraph, actions] of [
    [document.querySelector('.case-abstract div:last-child dd'), copy.overview],
    [section.querySelector('.study-prose'), copy.evidence]
  ]) {
    // Split only the original text node so punctuation and line breaks survive.
    let remaining = paragraph.firstChild;
    for (const [text, target] of Object.entries(actions)) {
      const offset = remaining.data.indexOf(text);
      if (offset < 0) continue;
      const figure = Array.isArray(target);
      if (figure && !openDetail) continue;
      const range = remaining.splitText(offset);
      remaining = range.splitText(text.length);
      const button = document.createElement('button');
      button.className = 'evidence-phrase';
      button.type = 'button';
      button.textContent = text;
      if (figure) {
        button.setAttribute('aria-haspopup','dialog');
        button.title = 'Inspect the paper figure';
        button.onclick = () => openDetail(...target, button);
      } else {
        const name = (picker ? picker.options[target] : options[target]).textContent;
        button.title = 'Show data for ' + name;
        button.setAttribute('aria-label', text + ' — ' + button.title);
        button.dataset.row = target;
        button.onclick = () => select(target, actions === copy.overview);
        links.push(button);
      }
      range.replaceWith(button);
    }
  }
  if (chart) {
    chart.addEventListener('click',sync);
    chart.addEventListener('change',sync);
    sync();
  }
}

export function initializeStory() {
  const controls = document.querySelector('.story-toggle');
  if (!controls) return;
  const columns = document.querySelectorAll('.story-copy');
  controls.hidden = false;
  [...controls.children].forEach((button,i) => button.addEventListener('click', () => {
    if (button.matches('[aria-pressed=true]')) return;
    for (const item of controls.children) item.setAttribute('aria-pressed',String(button === item));
    columns.forEach((column,index) => {
      for (const p of column.children) p.hidden = p !== column.children[i];
      if (!reduced()) column.children[i].animate([{opacity:0, transform:'translateY(6px)'},{opacity:1,transform:'none'}],
        {duration:300,delay:index*50,fill:'backwards',easing:'ease-out'});
    });
  }));
}
