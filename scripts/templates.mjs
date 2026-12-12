import { projects, publications } from '../dist/content.js';
import { briefs } from './case-briefs.mjs';
import { demoLoopVideo, demoVideoSection, evidenceVisual, leadFigure, manuscriptGallery, methodVisual } from './case-visuals.mjs';

const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Collapsed sections read as labeled cards: what kind of material, its title, a
// one-line preview, and a visible Show/Hide control. Native <details> keeps them
// keyboard-operable and readable without JavaScript.
const fold = ({cls='', kind, title, meta, body}) => `<details class="case-detail fold ${cls}"><summary><span class="fold-text"><span class="fold-kind">${kind}</span><span class="fold-title">${title}</span>${meta?`<span class="fold-meta">${meta}</span>`:''}</span><span class="fold-toggle" aria-hidden="true"><span class="fold-label"></span><span class="fold-icon"></span></span></summary><div class="fold-body">${body}</div></details>`;
const tableMeta = table => `${table.rows.length} rows · ${table.columns.length - 1} measures`;
let citeCount = 0;
const citeBlock = publication => {
  const id = `cite-${++citeCount}`;
  return `<div class="cite-block"><div class="cite-heading"><span>BibTeX · ${publication.venue}</span><button type="button" class="copy-cite" data-copy="${id}" hidden>Copy BibTeX</button></div><pre id="${id}"><code>${escapeHtml(publication.bibtex)}</code></pre></div>`;
};

const arrow = '<svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const external = (url, label, cls='text-link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${arrow}</a>`;
const node = (title, lines, primary=false) => `<div class="diagram-node${primary?' primary':''}"><strong>${title}</strong>${lines.map((s,i)=>`<p${i?' class="node-line"':''}>${s}</p>`).join('')}</div>`;
const flowArrow = '<span class="diagram-arrow" aria-hidden="true">→</span>';
const diagram = (id) => {
  if(id === 'parallax') return `<div class="diagram diagram-parallax"><div class="diagram-top">Preserve context across tools</div><div class="diagram-flow">${node('Conversation',['User intent','Questions & constraints'])}<span class="diagram-arrow" aria-hidden="true">⇄</span>${node('TaskFrame',['Workflow stage','Evidence & provenance'],true)}<span class="diagram-arrow" aria-hidden="true">⇄</span>${node('Applications',['Literature review','Network visualization'])}</div><div class="diagram-bottom">Application activity → semantic evidence → task continuation</div></div>`;
  if(id === 'virt-lab') return `<div class="diagram diagram-virt"><div class="diagram-top">Configurable teams · Shared spatial environment</div><div class="diagram-flow">${node('Scenario',['Roles & goals','Environment setup'])}${flowArrow}${node('Agent teams',['Reason · Act','Communicate'],true)}${flowArrow}${node('Inspection',['Event traces','Team behavior'])}</div><div class="agent-track" aria-hidden="true"><i>A</i><span></span><i>B</i><span></span><i>C</i><span></span><i>D</i></div><div class="diagram-bottom">Event scheduling + LLM reasoning + real-time coordination</div></div>`;
  if(id === 'hidden-in-plain-text') return `<div class="diagram diagram-rag"><div class="diagram-top">Where does evidence become an instruction?</div><div class="diagram-flow">${node('Social web',['Untrusted content','Attack carriers'])}${flowArrow}${node('Retrieval',['Sparse / dense','Mitigations'],true)}${flowArrow}${node('Generation',['Answer behavior','Utility & latency'])}</div><div class="trust-boundary"><span>Source content</span><span>↔ Trust boundary ↔</span><span>Agent behavior</span></div></div>`;
  return `<div class="diagram diagram-consent"><div class="diagram-top">Policy claims ↔ Observable choices</div><div class="diagram-flow">${node('Snapshot',['Monthly observations','Policy + interface'])}${flowArrow}${node('Align',['Clause changes','UI predicates'],true)}${flowArrow}${node('Audit',['Claim–UI alignment','Consent friction'])}</div><div class="timeline-strip"><span>t₁</span><i></i><span>t₂</span><i></i><span>t₃</span><i></i><span>tₙ</span></div><div class="diagram-bottom">Longitudinal comparison · No measured values depicted</div></div>`;
};

// Research agenda: three themes. They lead the hero and label every gallery card.
const agenda = [
  ['Shared context','How can human–agent systems preserve intent across tools and time?',['parallax','enactivecanvas']],
  ['Coordinated agents','How can agent teams support the study of human collaboration?',['virt-lab']],
  ['Inspectable evidence','How can AI-generated models and retrieved evidence become easier to audit?',['prediction-to-execution','hidden-in-plain-text','consentdiff']]
];
const themeOf = id => agenda.find(([, , ids]) => ids.includes(id))[0];

function projectVisual(p) {
  const media = p.image || p.teaser;
  if (!media) return diagram(p.id);
  return `<div class="card-media card-media-plain"><img class="paper-figure" src="${media.preview || media.src}" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="lazy" decoding="async"></div>`;
}

function projectMetadata(p) {
  const fields=p.metadata || [{label:'Role',value:p.role},{label:p.id==='hidden-in-plain-text'?'Team':p.id==='consentdiff'?'Context':'Advisor',value:p.advisor},{label:'Period',value:p.period},{label:'Status',value:p.status}];
  return `<dl class="case-metadata">${fields.map(f=>`<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('')}</dl>`;
}

function resultTable(r) {
  if (!r) return '';
  return `<section class="results-section" aria-labelledby="results-title"><p class="eyebrow">A closer look at the evidence</p><h2 id="results-title">${r.title}</h2><div class="table-scroll" tabindex="0" role="region" aria-label="${r.caption}"><table><caption>${r.caption}</caption><thead><tr>${r.columns.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${r.rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="results-note">${r.note}</p></section>`;
}

function projectRow(p) {
  return `<article class="project-row" id="project-${p.id}"><figure class="project-visual">${projectVisual(p)}</figure><div class="project-summary"><p class="eyebrow">${p.number} / ${themeOf(p.id)}</p><h3><a class="card-link" href="work/${p.id}/">${p.title}</a></h3><p class="subtitle">${p.subtitle}</p><p class="summary">${p.summary}</p><span class="text-link card-cue" aria-hidden="true">Read case study ${arrow}</span><p class="project-meta">${p.meta}</p></div></article>`;
}

const related = {
  parallax: ['enactivecanvas', 'What if you could show the AI exactly which notes matter?'],
  enactivecanvas: ['virt-lab', 'What changes when a team of AI agents shares the same spatial workspace?'],
  'virt-lab': ['prediction-to-execution', 'How can we check whether a model’s proposed action will actually run?'],
  'prediction-to-execution': ['hidden-in-plain-text', 'How do you trace an unreliable answer back to the evidence a model received?'],
  'hidden-in-plain-text': ['consentdiff', 'How can an audit connect what a website says with what it actually does?'],
  consentdiff: ['parallax', 'How can people trace an AI’s interpretation back to what they did on screen?']
};

export function caseStudy(p) {
  const [relatedId, connection] = related[p.id];
  const next = projects.find(project => project.id === relatedId);
  const nextFigure = next.image || next.teaser;
  const brief=briefs[p.id];
  return `<article class="case-study case-compact case-editorial" data-project="${p.id}">
    <a class="back-link" href="#project-${p.id}"><span aria-hidden="true">←</span> All work</a>
    <header id="case-question" class="case-heading">
      <div><p class="eyebrow">${p.category}</p><h1 tabindex="-1">${p.title}</h1>
        <dl class="case-abstract"><div><dt>My contribution</dt><dd>${p.summary}</dd></div>
        <div><dt>${p.id==='virt-lab'||p.id==='enactivecanvas'?'Team finding':'Research finding'}</dt><dd>${brief.takeaway}</dd></div></dl>
      </div>${projectMetadata(p)}
    </header>
    <nav class="case-toc" aria-label="On this page">${[['question','Overview'],['evidence','Evidence'],['contribution','Method'],['next','Next question']].map(([id,label])=>`<a href="work/${p.id}/#case-${id}" data-section="case-${id}">${label}</a>`).join('')}</nav>
    ${p.demoLoop ? `<section class="case-teaser" aria-label="${p.title} in use">${demoLoopVideo(p.demoLoop)}<p>${p.demoLoop.caption} <a href="${p.demoLoop.full}">${p.demoLoop.fullLabel} <span aria-hidden="true">↓</span></a></p></section>` : ''}
    ${p.image ? leadFigure(p) : ''}
    <section class="case-chapter" id="case-evidence">
      <div class="chapter-heading"><p class="eyebrow">Evidence</p><h2>${brief.evidenceTitle}</h2></div>
      ${evidenceVisual(p) || manuscriptGallery(p,'evidence')}
      <p class="study-prose">${p.evidence}</p>
      ${p.evidenceDetail?`<p class="study-prose">${p.evidenceDetail}</p>`:''}
      <p class="evidence-caveat">${brief.caveat}</p>
      ${evidenceVisual(p) ? manuscriptGallery(p,'evidence') : ''}
      ${p.results?fold({cls:'study-detail', kind:'Data', title:'Full results table and prediction errors', meta:tableMeta(p.results), body:resultTable(p.results)}):''}
      ${(p.tables||[]).map(table=>fold({cls:'study-detail', kind:'Data', title:table.label, meta:tableMeta(table), body:resultTable(table)})).join('')}
    </section>
    <section class="case-chapter" id="case-contribution">
      <div class="chapter-heading"><p class="eyebrow">Research question &amp; method</p><h2>${p.question}</h2></div>
      <p class="study-prose">${p.contribution}</p>
      ${methodVisual(p)}
      ${p.teaser ? leadFigure(p) : ''}
      ${manuscriptGallery(p,'method')}
      ${fold({cls:'method-notes', kind:'Method', title:brief.methodLabel, meta:`Study context and ${p.methods.length} steps`, body:`<div class="detail-body"><p>${p.context}</p><ol>${p.methods.map(([title,description])=>`<li><strong>${title}</strong><p>${description}</p></li>`).join('')}</ol></div>`})}
    </section>
    <section class="case-next-question" id="case-next"><p class="eyebrow">Next question</p><h2>${p.questionNext}</h2><p class="study-prose">${p.evaluation}</p></section>
    ${demoVideoSection(p)}
    ${(()=>{
      const links=p.links.filter(l=>!l.url.startsWith('assets/'));
      const cites=publications.filter(pub=>pub.project===p.id && pub.bibtex);
      return `<section class="case-sources" id="case-sources" aria-labelledby="sources-title"><h2 id="sources-title" class="eyebrow">Paper &amp; sources</h2>${links.length?`<div class="evidence-links">${links.map(l=>external(l.url,l.label)).join('')}</div>`:''}<p class="source-note">${p.source}</p>${cites.length?fold({cls:'cite-detail', kind:'Cite', title:'BibTeX', meta:`${cites.length} record${cites.length===1?'':'s'} to copy`, body:cites.map(citeBlock).join('')}):''}</section>`;
    })()}
    <nav class="case-navigation" aria-label="Related work"><a class="next-project-link" href="work/${next.id}/"><img src="${nextFigure.preview || nextFigure.src}" alt="" width="${nextFigure.width}" height="${nextFigure.height}" loading="lazy"><span class="related-copy"><span class="eyebrow">Related work</span><strong>${next.title}</strong><span class="next-project-subtitle">${connection}</span></span><span class="next-project-arrow" aria-hidden="true">↗</span></a></nav>
  </article>`.replace(/^[ \t]+$/gm, '');
}

// Compact card for the projects after the top three: figure, theme, title, subtitle, venue.
function compactRow(p) {
  return `<article class="project-row is-compact" id="project-${p.id}"><figure class="project-visual">${projectVisual(p)}</figure><div class="project-summary"><p class="eyebrow">${p.number} / ${themeOf(p.id)}</p><h3><a class="card-link" href="work/${p.id}/">${p.title}</a></h3><p class="subtitle">${p.subtitle}</p><p class="project-meta">${p.meta}</p></div></article>`;
}
// The gallery follows research priority: three featured cards, then a compact row.
export const projectList=`<div class="project-featured">${projects.slice(0,3).map(projectRow).join('')}</div><div class="project-more"><p class="eyebrow project-more-label">More research</p><div class="project-more-grid">${projects.slice(3).map(compactRow).join('')}</div></div>`;


export const heroAgenda = `<ol class="hero-agenda" aria-label="Research agenda">${agenda.map(([theme,question,ids])=>`<li><span class="agenda-theme">${theme}</span><span class="agenda-body"><span class="agenda-question">${question}</span><span class="agenda-work">${ids.map(id=>{const project=projects.find(item=>item.id===id);return `<a data-preview="${id}" href="work/${id}/">${project.title}</a>`;}).join('<span aria-hidden="true"> · </span>')}</span></span></li>`).join('')}</ol>`;
export const homeContinuation=`
  <section id="writing" class="writing-section" aria-labelledby="writing-title"><div class="section-line"><p class="eyebrow">02 — Research record</p><span>Publications & manuscripts</span></div><h2 id="writing-title" class="section-title">Selected writing</h2><div class="publication-list">${publications.map(p=>`<article class="publication"><details><summary><h3>${p.title}</h3></summary><p class="publication-subtitle">${p.subtitle}</p><p class="publication-authors">${p.authors}</p>${p.bibtex?citeBlock(p):''}</details><p class="publication-venue">${p.venue}</p>${p.caseId?`<a class="paper-link" href="work/${p.caseId}/">Case study ${arrow}</a>`:external(p.url,'Paper','paper-link')}</article>`).join('')}</div></section>
  <section id="background" class="background-section" aria-labelledby="background-title"><div class="section-line"><p class="eyebrow">03 — Background</p><span>Research through building</span></div><div class="background-heading"><h2 id="background-title">An engineering foundation.<br>A human-centered direction.</h2><div><h3>University of Wisconsin–Madison</h3><p>B.S. Computer Engineering & Computer Science</p><p>Expected May 2027 · Honors in Computer Science</p></div></div><div class="experience-list"><article><h3>Yifang’s Lab</h3><p>Task context and grounding in human–AI collaboration</p><span>2026</span></article><article><h3>People and Robots Laboratory</h3><p>Comparing and reproducing LLM behavior across versions</p><span>From 2025</span></article><article><h3>RINGZ Lab · Notre Dame</h3><p>Backend systems for multi-agent team simulations</p><span>Summer 2025</span></article><article><h3>Oshkosh × UW–Madison</h3><p>AI-ready data, source lineage, and retrieval pipelines</p><span>From Sep 2026</span></article></div></section>
  <section class="code-section" aria-labelledby="code-title"><div><p class="eyebrow">Supporting engineering work</p><h2 id="code-title">From ideas to working systems.</h2><p>A few public repositories alongside the research.</p>${external('https://github.com/TonyGuo30','Explore GitHub')}</div><div class="repo-list">${[['agent-arcade','Agent Arcade','TypeScript · Interactive agent environment'],['NutriPath','NutriPath','Java · Nutrition learning & meal planning'],['Pokemon-Fusion-Art-Generator','Pokémon Fusion Art Generator','Python · CS 566 course project']].map(([slug,title,desc])=>`<a href="https://github.com/TonyGuo30/${slug}" target="_blank" rel="noopener noreferrer"><span><strong>${title}</strong><small>${desc}</small></span>${arrow}</a>`).join('')}</div></section>`;

const built = new Date();
export const footer=`<div class="wrap footer-main"><h2>Let’s talk about<br>human–AI collaboration.</h2><div><a class="email-link" href="mailto:tonyguo0607@gmail.com">tonyguo0607@gmail.com ${arrow}</a><div class="footer-links">${external('https://github.com/TonyGuo30','GitHub','')}${external('https://tonyguo30.github.io/TonyGuo.github.io/','Personal website','')}</div><button class="copy-email" type="button">Copy email</button><p class="copy-status" role="status" aria-live="polite"></p></div></div><div class="wrap footer-bottom"><span>© ${built.getFullYear()} Tony (Haoze) Guo</span><span>Research portfolio · Updated ${new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric'}).format(built)}</span><a class="back-to-top" href="#">Back to top ↑</a></div>`;

