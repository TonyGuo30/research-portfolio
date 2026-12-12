export function manuscriptGallery(p, section) {
  const figures=(p.figures || []).filter(figure=>figure.section===section);
  if(!figures.length) return '';
  return `<section class="manuscript-gallery" aria-label="${section==='method'?'Method figures':'Study artifacts'} from the paper"><div class="manuscript-gallery-heading"><h3>${section==='method'?'From the manuscript':(p.evidenceGalleryTitle||'From the study')}</h3><span>Original figures · Click to inspect</span></div><div class="manuscript-grid">${figures.map(figure=>`<figure class="manuscript-figure" id="figure-${figure.id}"><a class="paper-figure-link manuscript-image" data-project="${p.id}" data-figure="${figure.id}" href="${figure.src}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.title} Figure ${figure.number}: ${figure.title}"><img src="${figure.src}" width="${figure.width}" height="${figure.height}" alt="${figure.alt}" loading="lazy" decoding="async"><span class="figure-zoom">Expand figure ↗</span></a><figcaption><span class="manuscript-source">${figure.source}</span><h4>${figure.title}</h4><p>${figure.caption}</p></figcaption></figure>`).join('')}</div></section>`;
}
// Figure 1 (or the conceptual teaser), shown whole; clicking it opens the figure viewer.
export function leadFigure(p) {
  const media = p.image || p.teaser;
  const caption = media.caption || p.caption;
  return `<figure class="lead-figure"><div class="lead-figure-paper"><div class="artifact-topline"><span>${p.image?'MANUSCRIPT · FIGURE 1':'CONCEPTUAL TEASER'}</span></div><a class="paper-figure-link manuscript-image" data-project="${p.id}" href="${media.src}" target="_blank" rel="noopener noreferrer" aria-label="Expand ${p.title} ${p.image?'Figure 1':'teaser'}"><img src="${media.src}" width="${media.width}" height="${media.height}" alt="${media.alt}" decoding="async"><span class="figure-zoom">Expand figure ↗</span></a></div><figcaption>${caption}</figcaption></figure>`;
}
const bar=(label,value,suffix='%')=>`<div class="data-bar"><span>${label}</span><div class="bar-track" aria-hidden="true"><i style="--value:${value}%"></i></div><strong>${Number(value).toFixed(suffix ? 1 : 2)}${suffix}</strong></div>`;
export function evidenceVisual(p){
  if(p.id==='parallax') return `<section class="evidence-explorer" aria-labelledby="chart-title"><div class="chart-heading"><div><h3 id="chart-title">Perceived usability</h3><p>Mean System Usability Scale score · 0–100</p></div></div><div class="chart-panels">${[['literature','Literature Synthesis · 8 researchers',74.38,59.38],['network','Network Analysis · 4 researchers',86.88,47.50]].map(([id,label,a,b])=>`<div class="chart-panel" data-chart-panel="${id}"><p class="chart-context">${label}</p>${bar('Parallax',a,'')}${bar('CLI baseline',b,'')}<div class="chart-axis"><span>0</span><span>50</span><span>100</span></div></div>`).join('')}</div><p class="chart-note">Each researcher used both Parallax and the command-line baseline with the same model and tools.</p></section>`;
  if (p.ablation) {
    const {caption, rows, note} = p.ablation;
    return `<figure class="ablation-plate"><table class="paired-metrics ablation-metrics"><caption>${caption}</caption>
      <thead><tr><th scope="col">Condition</th><th scope="col">Victims rescued (of 35)</th><th scope="col">Steps</th></tr></thead>
      <tbody>${rows.map(([condition, rescued, steps])=>{
        const mine = condition === 'No event scheduling manager';
        return `<tr${mine?' class="is-mine"':''}><th scope="row">${condition}${mine?'<small>Component I implemented</small>':''}</th><td><strong>${rescued}</strong><span aria-hidden="true"><i style="width:${(rescued/35*100).toFixed(1)}%"></i></span></td><td class="steps">${steps}</td></tr>`;
      }).join('')}</tbody></table><figcaption class="chart-note">${note}</figcaption></figure>`;
  }
  if (p.results) {
    return `<table class="paired-metrics"><caption>Share of the 300 formalization conditions · Manuscript Table 3</caption>
      <thead><tr><th scope="col">Model</th><th scope="col">Correct family</th><th scope="col">Runnable specification</th></tr></thead>
      <tbody>${p.results.rows.map(([model, accuracy, coverage])=>`<tr><th scope="row">${model}</th>${[accuracy,coverage].map(value=>`<td><strong>${value}</strong><span aria-hidden="true"><i style="width:${value}"></i></span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  if (p.defenses) {
    const {caption, rows} = p.defenses;
    return `<figure class="result-plate"><figcaption>Models following embedded instructions</figcaption>
      <p class="chart-context">${caption}</p>
      ${rows.map(([label, value], i) => bar(label, value).replace('class="data-bar"', `class="data-bar ${i ? 'is-defended' : 'is-baseline'}"`)).join('')}
      <p class="chart-note">95% confidence intervals: ${rows.map(([label, , ci]) => `${label.toLowerCase()} ${ci}%`).join(', ')}.</p></figure>`;
  }
  if (p.effects) {
    const {caption, rows} = p.effects;
    const max = 0.15;
    return `<figure class="result-plate effect-plate"><figcaption>Interface features associated with alignment</figcaption>
      <p class="chart-context">${caption}</p>
      ${rows.map(([label, value, ci]) => `<div class="data-bar"><span>${label}</span><div class="bar-track" aria-hidden="true"><i style="--value:${(value/max*100).toFixed(1)}%"></i></div><strong>+${value.toFixed(2)}</strong></div>`).join('')}
      <p class="chart-note">95% confidence intervals: ${rows.map(([label, , ci]) => `${label} ${ci}`).join('; ')}. Bars share a 0–0.15 axis.</p></figure>`;
  }
  return '';
}

// Silent looping excerpt. Without JavaScript it is an ordinary video with controls;
// teaser.js removes the controls, plays it only while visible, and adds a pause button.
export function demoLoopVideo(loop, label='System demo · silent loop') {
  return `<div class="teaser-frame" style="aspect-ratio:${loop.width}/${loop.height}"><video class="teaser-video" muted loop playsinline controls preload="none" poster="${loop.poster}" width="${loop.width}" height="${loop.height}" aria-label="${loop.label}"><source src="${loop.src}" type="video/mp4"></video><span class="teaser-label" aria-hidden="true">${label}</span><button type="button" class="teaser-toggle" hidden>Pause</button></div>`;
}

// Full system demo near the end of a case study, with an optional design note.
export function demoVideoSection(p) {
  const video = p.demoVideo;
  if (!video) return '';
  const checkpoint = p.figures?.find(figure => figure.id === 'demo-checkpoint');
  return `<section id="demo-video" class="demo-video demo-video-standalone" aria-labelledby="demo-video-title">
    <p class="eyebrow">System demo</p>
    <h3 id="demo-video-title">${video.title}</h3>
    <video controls playsinline preload="none" poster="${video.poster}" width="${video.width}" height="${video.height}" style="aspect-ratio:${video.width}/${video.height}" aria-labelledby="demo-video-title">
      <source src="${video.src}" type="video/mp4">
      <a href="${video.src}">Open the demo video</a>
    </video>
    ${video.note ? `<p class="demo-decision"><strong>My design decision</strong> ${video.note}</p>` : ''}
    ${checkpoint ? `<p class="checkpoint">The annotation checkpoint lists <a class="paper-figure-link" data-project="parallax" data-figure="demo-checkpoint" data-focus="0" href="${checkpoint.src}">P004</a> with <a class="paper-figure-link" data-project="parallax" data-figure="demo-checkpoint" data-focus="1" href="${checkpoint.src}">seven highlights</a> across four pages.</p>` : ''}
  </section>`;
}

// Explanatory example that belongs with the method: what one claim-to-choice check looks like.
export function methodVisual(p) {
  if (p.id==='consentdiff') {
    return `<figure class="result-plate policy-plate"><figcaption>From a policy claim to an observable choice</figcaption>
      <div class="policy-example"><div><h3>Policy promise</h3><p>A visitor can easily decline optional cookies.</p></div>
      <div><h3>Interface check</h3><p>Look at the first consent banner.</p><div class="banner-example"><span>Reject all</span><span>Accept all</span></div></div></div>
      <p class="chart-note">Illustrative claim and interface check. In the audit, the associated difference in alignment score was +0.12 (95% CI 0.11–0.13).</p></figure>`;
  }
  return '';
}
