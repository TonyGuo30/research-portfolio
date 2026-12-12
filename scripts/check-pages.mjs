import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { projects } from '../dist/content.js';
import { phrases } from '../dist/narrative.js';
import { briefs } from './case-briefs.mjs';

// Verify the HTTP documents contain the research before any browser JS runs.
const root = new URL('../dist/', import.meta.url);
const home = await readFile(new URL('index.html', root), 'utf8');
assert.equal((home.match(/class="project-row(?: is-compact)?"/g) || []).length, projects.length);
for (const project of projects) {
  assert.ok(home.includes(`href="work/${project.id}/"`), `Missing link: ${project.id}`);
  const page = await readFile(new URL(`work/${project.id}/index.html`, root), 'utf8');
  assert.ok(page.includes(project.question), `Missing question: ${project.id}`);
  assert.ok(page.includes(project.contribution), `Missing contribution: ${project.id}`);
  assert.ok(page.includes(project.evidence), `Missing evidence: ${project.id}`);
  assert.ok(page.includes(project.source), `Missing source: ${project.id}`);
  for (const text of [project.context, project.evaluation, project.evidenceDetail, ...project.methods.flat()].filter(Boolean)) {
    assert.ok(page.includes(text), `Lost research detail: ${project.id}`);
  }
  const brief=briefs[project.id];
  assert.ok(page.includes(`<p class="evidence-caveat">${brief.caveat}</p>`), `Missing visible qualification: ${project.id}`);
  assert.ok(page.includes(project.summary) && page.includes(brief.takeaway), `Missing concise overview: ${project.id}`);
  assert.ok(page.includes('<base href="../../">'), `Broken asset base: ${project.id}`);
  for (const section of ['question', 'contribution', 'evidence', 'next']) {
    assert.ok(page.includes(`id="case-${section}"`), `Missing section: ${project.id}/${section}`);
    assert.ok(page.includes(`href="work/${project.id}/#case-${section}"`), `Broken chapter: ${project.id}/${section}`);
  }
  assert.ok(!page.includes('{{'), `Unrendered template: ${project.id}`);
}
assert.ok(!home.includes('{{'), 'Unrendered home template');
console.log(`Verified all ${projects.length} projects and complete case studies are present without JavaScript.`);

// Each case study shows its lead figure whole, keeps chart values in the HTML,
// and ends with one Paper & sources block.
for (const project of projects) {
  const page=await readFile(new URL(`work/${project.id}/index.html`,root),'utf8');
  const media = project.image || project.teaser;
  assert.ok(page.includes('class="lead-figure"') && page.includes(`src="${media.src}"`), `Missing lead figure: ${project.id}`);
  assert.ok(!page.includes('data-figure-view') && !page.includes('class="demo-walkthrough"'), `Removed figure controls returned: ${project.id}`);
  assert.ok(!/class="chart-panel"[^>]* hidden/.test(page),'Charts must survive without JavaScript');
  if(project.results){
    for(const row of project.results.rows) for(const value of row.slice(1,3)) assert.ok(page.includes(`<strong>${value}</strong>`));
  }
  assert.equal((page.match(/id="case-sources"/g) || []).length, 1, `One Paper & sources block: ${project.id}`);
  assert.ok(!page.includes('Back to selected work'), `Duplicate back link: ${project.id}`);
}
// The homepage keeps one way to browse: the folio and the gallery, one link per card.
for (const gone of ['id="research-lens"', 'id="work-index"', 'data-filter=', 'search-trigger', 'data-work-view']) {
  assert.ok(!home.includes(gone), `Removed homepage element returned: ${gone}`);
}
for (const project of projects) {
  const row = home.match(new RegExp(`<article class="project-row[^"]*" id="project-${project.id}">[\\s\\S]*?</article>`))[0];
  assert.equal((row.match(/<a /g) || []).length, 1, `Gallery card should have one link: ${project.id}`);
}
console.log('Verified lead figures, chart values, one sources block per case study, and a single-link gallery.');


// Every local file a page references must ship, including posters and preview images.
import { publications } from '../dist/content.js';
import { access } from 'node:fs/promises';
const pages = [['index.html', home], ...await Promise.all(projects.map(async p => [`work/${p.id}/index.html`, await readFile(new URL(`work/${p.id}/index.html`, root), 'utf8')]))];
for (const [name, html] of pages) {
  for (const [, ref] of html.matchAll(/(?:src|href|poster)="((?:assets|work)\/[^"#?]*)/g)) {
    const file = ref.endsWith('/') ? `${ref}index.html` : ref;
    await access(new URL(file, root)).catch(() => assert.fail(`Missing file ${ref} referenced by ${name}`));
  }
  for (const property of ['og:title', 'og:description', 'og:image', 'og:url']) {
    assert.ok(html.includes(`property="${property}"`), `Missing ${property}: ${name}`);
  }
  const image = html.match(/property="og:image" content="https:\/\/tonyguo30\.github\.io\/research-portfolio\/([^"]+)"/)?.[1];
  assert.ok(image, `Preview image must be absolute: ${name}`);
  await access(new URL(image, root)).catch(() => assert.fail(`Missing preview image ${image}: ${name}`));
}
const parallaxPage = pages.find(([name]) => name.startsWith('work/parallax/'))[1];
for (const html of [home, parallaxPage]) assert.ok(html.includes('assets/parallax-teaser.mp4') && html.includes('class="teaser-toggle"'), 'Missing Parallax demo loop');
for (const id of ['enactivecanvas', 'virt-lab']) {
  const casePage = pages.find(([name]) => name.startsWith(`work/${id}/`))[1];
  for (const html of [home, casePage]) assert.ok(html.includes(`assets/${id}-teaser.mp4`), `Missing ${id} demo loop`);
  assert.ok(casePage.includes('id="demo-video"') && casePage.includes(`assets/${id}-demo.mp4`), `Missing full ${id} demo`);
}
const canvasPage = pages.find(([name]) => name.startsWith('work/enactivecanvas/'))[1];
for (const html of [home, canvasPage]) assert.ok(html.includes('assets/enactivecanvas-teaser.mp4'), 'Missing EnactiveCanvas demo loop');
assert.ok(canvasPage.includes('id="demo-video"') && canvasPage.includes('assets/enactivecanvas-demo.mp4'), 'Missing full EnactiveCanvas demo');
for (const publication of publications.filter(p => p.bibtex)) {
  const key = publication.bibtex.match(/^@\w+\{([^,]+),/)[1];
  assert.ok(home.includes(key), `Missing citation on homepage: ${key}`);
  const casePage = pages.find(([name]) => name === `work/${publication.project}/index.html`)[1];
  assert.ok(casePage.includes(key), `Missing citation on case study: ${key}`);
}
assert.ok(home.includes('class="hero-agenda"'), 'Missing research agenda');
console.log('Verified local files, link previews, demo loops and full demos, citations, and the research agenda.');

// Every page names who the portfolio belongs to, in the header, once.
for (const [name, html] of pages) {
  const header = html.slice(html.indexOf('<header class="site-header'), html.indexOf('</header>'));
  assert.ok(header.includes('Tony (Haoze) Guo') && header.includes('University of Wisconsin–Madison'), `Header must name the author and university: ${name}`);
}
assert.ok(!home.includes('class="hero-kicker"') && !home.includes('class="hero-author"'), 'Name should not repeat in the hero');
console.log('Verified the header names the author and university on every page.');

// Ablation values stay in the HTML without JavaScript.
for (const project of projects.filter(p => p.ablation)) {
  const page = pages.find(([name]) => name === `work/${project.id}/index.html`)[1];
  for (const [condition, rescued, steps] of project.ablation.rows) assert.ok(page.includes(condition) && page.includes(`<strong>${rescued}</strong>`) && page.includes(steps), `Missing ablation row: ${condition}`);
  for (const table of project.tables || []) for (const row of table.rows) assert.ok(page.includes(row[row.length - 1]), `Missing table value: ${row[0]}`);
}
console.log('Verified ablation and full-table values.');

// The gallery shows priority: three featured cards, then compact cards, each labeled with its agenda theme.
const featured = home.slice(home.indexOf('class="project-featured"'), home.indexOf('class="project-more"'));
assert.deepEqual([...featured.matchAll(/id="project-([^"]+)"/g)].map(m => m[1]), projects.slice(0,3).map(p => p.id), 'Top three projects lead the gallery');
assert.equal((home.match(/class="project-row is-compact"/g) || []).length, projects.length - 3, 'Remaining projects use compact cards');
for (const theme of ['Shared context', 'Coordinated agents', 'Inspectable evidence']) assert.ok(featured.includes(theme) || home.includes(`/ ${theme}</p>`), `Missing theme label: ${theme}`);
assert.ok(!home.includes('class="diagram-caption"'), 'Gallery thumbnails carry no captions');
console.log('Verified gallery priority, compact cards, and theme labels.');

// Published-paper results stay in the HTML: per-defense rates and interface effects.
for (const project of projects.filter(p => p.defenses || p.effects)) {
  const page = pages.find(([name]) => name === `work/${project.id}/index.html`)[1];
  for (const [label, value, ci] of (project.defenses || project.effects).rows) {
    const shown = project.defenses ? `${value.toFixed(1)}%` : `+${value.toFixed(2)}`;
    assert.ok(page.includes(label) && page.includes(`<strong>${shown}</strong>`) && page.includes(ci), `Missing result: ${project.id} ${label}`);
  }
  for (const table of project.tables || []) for (const row of table.rows) assert.ok(page.includes(row[row.length - 1]), `Missing table value: ${project.id} ${row[0]}`);
}
console.log('Verified per-defense rates, interface effects, and their tables.');

// These links are enhanced in reading order. Catch copy edits that orphan a link.
const nextById = new Map();
for (const project of projects) {
  const page = await readFile(new URL(`work/${project.id}/index.html`,root),'utf8');
  const next = page.match(/class="next-project-link" href="work\/([^/]+)\/"/)?.[1];
  assert.ok(page.includes('class="related-copy"'), `Missing related project: ${project.id}`);
  nextById.set(project.id, next);
  for (const [part, text] of [['overview',briefs[project.id].takeaway],['evidence',project.evidence]]) {
    let cursor = 0;
    for (const [phrase, target] of Object.entries(phrases[project.id][part])) {
      const offset = text.indexOf(phrase,cursor);
      assert.ok(offset >= 0, `Missing linked phrase in ${project.id}: ${phrase}`);
      cursor = offset + phrase.length;
      if (Array.isArray(target)) assert.ok(project.figures.some(f=>f.id === target[0]));
      else {
        const data = project.results || project.ablation || project.effects || project.tables?.[0];
        assert.ok(target >= 0 && target < (project.id==='parallax' ? 2 : data.rows.length));
      }
    }
  }
}
const visited = new Set();
let id = projects[0].id;
while (nextById.has(id) && !visited.has(id)) {
  visited.add(id);
  id = nextById.get(id);
}
assert.equal(visited.size,projects.length);
assert.equal(id,projects[0].id);
console.log('Verified inline references and related project links.');
