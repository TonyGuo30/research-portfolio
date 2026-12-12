// Positions are percentages of the original figure: center x, center y, field width.
const regions = {
  'parallax': [['Conversation',16,50,34],['Grounding loop',51,50,39],['Workflows',84,50,32]],
  'grounding-comparison': [['Conversation',24,50,48],['Shared workspace',75,50,49]],
  'research-workflows': [['Read back',55,15,34],['Literature synthesis',37,48,37],['Network analysis',37,83,37]],
  'demo-checkpoint': [['P004',12,35,36],['Seven highlights',50,35,32]],
  'enactivecanvas': [['Selected notes',19,25,28],['Canvas',48,49,39],['AI context',86,78,23]],
  'design-space': [['Scale',10,23,21],['Distance',50,23,21],['Connection',10,75,21],['Layers',50,75,21]],
  'interaction-features': [['Intent',15,15,25],['Divergence',42,50,23],['Convergence',65,50,24]],
  'participant-canvases': [['A · Branches',23,27,24],['B · Idea groups',67,35,30],['B · Connections',76,71,28]],
  'virt-lab': [['Scenario',15,50,29],['Agent environment',51,54,40],['Outcomes',86,61,30]],
  'ground-truth': [['Communication',11,52,24],['Coordination',28,52,22],['Team success',94,52,23]],
  'prediction-to-execution': [['Inputs',16,50,33],['Formalization',49,52,36],['Evaluation',84,50,34]],
  'hidden-in-plain-text': [['Sources',15,52,30],['Retrieval',52,52,42],['Evaluation',89,52,23]],
  'rank-impact': [['Low fractions',30,45,38],['High fractions',82,56,36]],
  'consentdiff': [['Snapshots',18,50,35],['Parallel analysis',51,50,34],['Alignment',84,50,33]],
  'alignment-distributions': [['Regions',25,50,49],['Verticals',75,50,49]]
};

export function initializeViewer(project) {
  const links = [...document.querySelectorAll('.paper-figure-link')];
  if (!links.length || !window.HTMLDialogElement) return;
  const figures = [...new Set(links.map(link => link.dataset.figure || project.id))];
  const dialog = document.createElement('dialog');
  dialog.className = 'figure-dialog';
  dialog.setAttribute('aria-labelledby','viewer-title');
  dialog.innerHTML = `<div class="viewer-header">
    <h2 id="viewer-title"></h2>
    <div class="viewer-tools">
      <button class="viewer-zoom" type="button">Zoom in</button>
      <a class="viewer-original" target="_blank" rel="noopener noreferrer">Open original ↗</a>
      <button class="viewer-close" type="button" aria-label="Close figure" autofocus>×</button>
    </div>
  </div>
  <div class="viewer-strip">
    <div class="viewer-paging"><button aria-label="Previous figure">←</button><span></span><button aria-label="Next figure">→</button></div>
    <div class="viewer-focus" role="group" aria-label="Focus on a detail"></div>
  </div>
  <div class="viewer-window">
    <div class="viewer-stage" tabindex="0" aria-label="Figure. Scroll or drag to pan when zoomed.">
      <div class="viewer-plane"><img draggable="false" alt=""><span hidden></span></div>
    </div>
    <button class="overview-map" aria-label="Recenter zoomed view" hidden><img alt=""><i></i></button>
  </div>
  <p class="viewer-caption" aria-live="polite"></p>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const stage = find('.viewer-stage');
  const plane = find('.viewer-plane');
  const image = plane.querySelector('img');
  const map = find('.overview-map');
  const marker = map.querySelector('i');
  const focus = find('.viewer-focus');
  const zoom = find('.viewer-zoom');
  let trigger, current, media, frame, active;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function updateMap() {
    if (map.hidden) return;
    const w = Math.min(1,stage.clientWidth / plane.offsetWidth);
    const h = Math.min(1,stage.clientHeight / plane.offsetHeight);
    Object.assign(marker.style, {
      width:w*100+'%',height:h*100+'%',
      left:stage.scrollLeft/plane.offsetWidth*100+'%',top:stage.scrollTop/plane.offsetHeight*100+'%'
    });
  }
  function move(x,y,width) {
    plane.style.width = width + 'px';
    stage.scrollLeft = x * width - stage.clientWidth/2;
    stage.scrollTop = y * plane.offsetHeight - stage.clientHeight/2;
    updateMap();
  }
  function inspect(index,animate=true) {
    cancelAnimationFrame(frame);
    active = index;
    const fitted = index === null;
    const fit = Math.min(media.width, stage.clientWidth-12, (stage.clientHeight-12)*media.width/media.height);
    const [,x,y,span] = regions[current]?.[index] || ['',50,50,44];
    // Keep thin lettering close to its source resolution, including on dense screens.
    const limit = Math.max(fit * 1.2, media.width);
    const detailWidth = current === 'participant-canvases' && index >= 0 ? 2400 : 0;
    const target = Math.max(stage.clientWidth * 100 / span, detailWidth);
    const width = Math.round(fitted ? fit : Math.min(target, limit));
    const fromWidth = plane.offsetWidth;
    const fromX = fromWidth > stage.clientWidth ? (stage.scrollLeft + stage.clientWidth/2)/fromWidth : .5;
    const fromY = plane.offsetHeight > stage.clientHeight ? (stage.scrollTop + stage.clientHeight/2)/plane.offsetHeight : .5;
    zoom.textContent = fitted ? 'Zoom in' : 'Fit to view';
    zoom.setAttribute('aria-pressed',String(!fitted));
    map.hidden = fitted;
    stage.classList.toggle('is-zoomed',!fitted);
    plane.querySelector('span').hidden = current !== 'demo-checkpoint' || fitted;
    [...focus.children].forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
    const start = performance.now();
    function step(now) {
      const t = animate && !reduced.matches ? 1-Math.pow(1-Math.min(1,Math.max(0,now-start)/380),3) : 1;
      move(fromX+(x/100-fromX)*t,fromY+(y/100-fromY)*t,fromWidth+(width-fromWidth)*t);
      if (t<1) frame = requestAnimationFrame(step);
    }
    step(start);
  }

  function show(id,point=null) {
    current = id;
    const lead = id === project.id;
    media = lead ? project.image || project.teaser : project.figures.find(item => item.id===id);
    const title = lead ? (project.image ? 'Figure 1' : 'Conceptual teaser') :
      media.number ? `Figure ${media.number} · ${media.title}` : media.title;
    find('#viewer-title').textContent = `${project.title} · ${title}`;
    find('.viewer-caption').textContent = media.caption || project.caption;
    find('.viewer-original').href = media.src;
    image.src = map.querySelector('img').src = media.src;
    image.alt = media.alt;
    plane.style.aspectRatio = `${media.width} / ${media.height}`;
    find('.viewer-paging').hidden = figures.length < 2;
    find('.viewer-paging span').textContent = `${figures.indexOf(id)+1} / ${figures.length}`;
    focus.replaceChildren();
    (regions[id] || []).forEach(([label],index) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.addEventListener('click', () => inspect(index));
      focus.append(button);
    });
    if (!dialog.open) dialog.showModal();
    inspect(null,false);
    if (point !== null) inspect(point);
  }
  function advance(direction) {
    show(figures[(figures.indexOf(current)+direction+figures.length)%figures.length]);
  }
  for (const link of links) {
    const id = link.dataset.figure || project.id;
    link.addEventListener('click',event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      show(id,link.hasAttribute('data-focus') ? Number(link.dataset.focus) : null);
    });
    if (id === 'participant-canvases') {
      const points = document.createElement('div');
      points.className = 'inspect-points';
      regions[id].forEach(([label],i) => {
        const button = document.createElement('button');
        button.textContent = label;
        button.addEventListener('click', () => { trigger=button; show(id,i); });
        points.append(button);
      });
      link.after(points);
    }
  }
  zoom.addEventListener('click', () => inspect(active === null ? -1 : null));
  find('.viewer-paging button:first-child').addEventListener('click', () => advance(-1));
  find('.viewer-paging button:last-child').addEventListener('click', () => advance(1));
  dialog.addEventListener('keydown',event => {
    if (active !== null || figures.length<2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(event.key==='ArrowLeft'?-1:1);
    }
  });
  map.addEventListener('click',e => {
    cancelAnimationFrame(frame);
    const rect = map.getBoundingClientRect();
    move(e.detail ? (e.clientX-rect.left)/rect.width : .5,e.detail ? (e.clientY-rect.top)/rect.height : .5,plane.offsetWidth);
  });
  stage.addEventListener('scroll', updateMap, {passive:true});
  let drag;
  stage.addEventListener('pointerdown',e => {
    cancelAnimationFrame(frame);
    if (active===null || e.pointerType!=='mouse' || e.button!==0) return;
    drag = [stage.scrollLeft+e.clientX,stage.scrollTop+e.clientY];
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
    e.preventDefault();
  });
  stage.addEventListener('pointermove',e => {
    if (!drag) return;
    stage.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY);
  });
  stage.addEventListener('lostpointercapture',() => {drag=null;stage.classList.remove('is-dragging');});
  window.addEventListener('resize', () => { if (dialog.open) inspect(active,false); });
  find('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click',e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame);
    trigger?.focus({preventScroll:true});
  });
  addEventListener('hashchange', () => dialog.close());
  return (id, point, source) => {
    trigger = source;
    show(id, point);
  };
}
