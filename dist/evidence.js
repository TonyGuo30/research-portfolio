// Upgrade the published tables in place. They remain the no-script view.
function picker(title, labels, initial, onChange) {
  const label = document.createElement('label');
  label.className = 'evidence-choice';
  label.textContent = title;
  const select = document.createElement('select');
  labels.forEach((name,i) => select.add(new Option(name, String(i))));
  select.selectedIndex = initial;
  select.addEventListener('change', () => onChange(select.selectedIndex));
  label.append(select);
  return label;
}

function tabs(labels, onChange) {
  const group = document.createElement('div');
  group.className = 'evidence-tabs';
  labels.forEach((label,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed',String(index===0));
    button.addEventListener('click', () => {
      for (const item of group.children) item.setAttribute('aria-pressed', String(item===button));
      onChange(index);
    });
    group.append(button);
  });
  return group;
}

function compareRows(project, section) {
  const ablation = Boolean(project.ablation);
  const table = section.querySelector('.paired-metrics');
  const rows = (project.ablation || project.results).rows;
  const initial = ablation ? 3 : rows.findIndex(row => row[0] === 'Llama 3.3 70B');
  const names = rows.map(([name]) => name === 'No event scheduling manager' ? 'No event scheduler' : name);
  const box = document.createElement('div');
  box.className = 'compare-plate';
  box.innerHTML = `<div class="compare-head"></div>
    <div class="profile-bars"></div><p class="compare-note" aria-live="polite"></p>`;
  const head = box.querySelector('.compare-head');
  const note = box.querySelector('.compare-note');
  const bars = box.querySelector('.profile-bars');
  const choice = picker(ablation?'Test condition':'Model', names, initial, render);
  head.append(choice);
  const units = document.createElement('span');
  units.textContent = ablation ? 'Mean rescues out of 35 · Easy map · 3 runs' : '300 formalization conditions · Table 3';
  head.append(units);
  const labels = ablation ? ['Full system', 'Selected condition'] : ['Correct family','Runnable specification'];
  for (const label of labels) {
    const row = document.createElement('div');
    row.innerHTML = '<span></span><strong></strong><div class="bar-track"><i></i></div>';
    row.firstChild.textContent = label;
    bars.append(row);
  }
  function render(index) {
    const [name,first,second] = rows[index];
    const values = ablation ? [rows[0][1],first] : [first,second];
    values.forEach((value,i) => {
      const row = bars.children[i];
      row.querySelector('strong').textContent = value;
      row.querySelector('i').style.setProperty('--value', parseFloat(value)/(ablation?35:100)*100+'%');
    });
    if (ablation) {
      bars.lastElementChild.hidden = index===0;
      bars.lastElementChild.firstChild.textContent = names[index];
      const steps = second.startsWith('>') ? 'The team reached the 2,000-step limit.' : `The team finished in ${second} steps on average.`;
      const difference = rows[0][1] - first;
      note.textContent = (difference ? `${Number(difference.toFixed(2))} fewer rescues on average. ` : '') + steps;
      if (name === 'No event scheduling manager') {
        note.textContent = `Without the scheduler I implemented, teams rescued ${difference.toFixed(2)} fewer victims on average before the 2,000-step limit.`;
      }
    } else {
      const gap = parseFloat(second) - parseFloat(first);
      note.textContent = `Execution coverage was ${Math.abs(gap).toFixed(1)} percentage points ${gap<0?'lower':'higher'} than family accuracy. The benchmark scores these independently.`;
    }
  }
  const full = document.createElement('details');
  full.className = 'all-conditions';
  full.innerHTML = '<summary></summary>';
  full.firstChild.textContent = ablation ? 'Compare all five conditions' : 'Compare all six models';
  const original = table.closest('figure') || table;
  original.before(box);
  full.append(original);
  box.append(full);
  render(initial);
}

function usability(section) {
  const chart = section.querySelector('.evidence-explorer');
  const panels = [...chart.querySelectorAll('.chart-panel')];
  const note = document.createElement('p');
  note.className = 'compare-note';
  note.setAttribute('aria-live','polite');
  const switchTo = index => {
    const previous = panels.find(panel => !panel.hidden);
    panels.forEach((panel,i) => panel.hidden = i !== index);
    if (previous !== panels[index] && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const before = previous.querySelectorAll('.bar-track i');
      panels[index].querySelectorAll('.bar-track i').forEach((bar,i) => {
        bar.animate([{width:before[i].style.getPropertyValue('--value')}, {width:bar.style.getPropertyValue('--value')}],
          {duration:460,easing:'cubic-bezier(.2,.7,.2,1)'});
      });
    }
    const [a,b] = [...panels[index].querySelectorAll('strong')].map(item => Number(item.textContent));
    note.textContent = `Parallax scored ${(a-b).toFixed(2)} points higher on average in this cohort.`;
  };
  chart.querySelector('.chart-panels').before(tabs(['Literature synthesis','Network analysis'], switchTo));
  chart.querySelector('.chart-panels').after(note);
  switchTo(0);
}

function defenseRates(project,section) {
  const plate = section.querySelector('.result-plate');
  const table = project.tables[0];
  const rows = table.rows;
  const bars = [...plate.querySelectorAll('.data-bar')];
  const context = plate.querySelector('.chart-context');
  const confidence = plate.querySelector('.chart-note');
  const render = index => {
    const [name,...values] = rows[index];
    context.textContent = `${name} · Share of queries following an embedded instruction · Table 1`;
    const intervals = values.map((value,i) => {
      const [rate,low,high] = value.match(/[\d.]+/g);
      bars[i].querySelector('strong').textContent = rate+'%';
      bars[i].querySelector('i').style.setProperty('--value',rate+'%');
      return `${table.columns[i+1]} ${low}–${high}%`;
    });
    confidence.textContent = '95% confidence intervals · '+intervals.join(' · ');
  };
  confidence.setAttribute('aria-live','polite');
  plate.querySelector('figcaption').after(picker('Content type', rows.map(row=>row[0]), rows.length-1, render));
}

function alignment(project,section) {
  const plate = section.querySelector('.effect-plate');
  const bars = [...plate.querySelectorAll('.data-bar')];
  const note = document.createElement('p');
  note.className = 'compare-note';
  note.setAttribute('aria-live','polite');
  const prompts = ['Can visitors decline on the first banner?', 'How many actions does declining take?', 'Are optional choices off to begin with?'];
  function select(index) {
    const [,value,interval] = project.effects.rows[index];
    note.textContent = `${prompts[index]} Associated difference +${value.toFixed(2)} on the 0–1 alignment scale (95% CI ${interval}).`;
    bars.forEach((bar,i) => bar.querySelector('button').setAttribute('aria-pressed',String(i===index)));
  }
  bars.forEach((bar,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = bar.firstChild.textContent;
    button.addEventListener('click', () => select(index));
    bar.firstChild.replaceWith(button);
  });
  plate.querySelector('.chart-note').before(note);
  select(0);
}

export function initializeEvidence(project) {
  const section = document.querySelector('#case-evidence');
  if (!section) return;
  if (project.ablation || project.results) compareRows(project,section);
  if (project.defenses) defenseRates(project,section);
  if (project.effects) alignment(project,section);
  if (project.id === 'parallax') usability(section);
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const bars = entry.target.querySelectorAll('.bar-track i, td i');
      bars.forEach((bar,i) => bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
        {duration:500,delay:i*45,fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'}));
      observer.unobserve(entry.target);
    }
  });
  section.querySelectorAll('.profile-bars,.result-plate,.chart-panel,.paired-metrics').forEach(el => observer.observe(el));
}
