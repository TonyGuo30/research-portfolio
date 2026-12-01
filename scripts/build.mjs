import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { folio, workIndex } from './folio.mjs';
import { projects } from '../dist/content.js';
import { projectList, homeContinuation, footer, caseStudy, heroAgenda } from './templates.mjs';

// Absolute URLs are required for link previews and canonical links.
const SITE = 'https://tonyguo30.github.io/research-portfolio/';
const attr = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const meta = ({url, title, description, image, alt, type}) => [
  `<link rel="canonical" href="${url}">`,
  `<meta property="og:type" content="${type}">`,
  `<meta property="og:site_name" content="Tony (Haoze) Guo — Research Portfolio">`,
  `<meta property="og:title" content="${attr(title)}">`,
  `<meta property="og:description" content="${attr(description)}">`,
  `<meta property="og:url" content="${url}">`,
  `<meta property="og:image" content="${SITE}${image}">`,
  `<meta property="og:image:width" content="1200">`,
  `<meta property="og:image:height" content="630">`,
  `<meta property="og:image:alt" content="${attr(alt)}">`,
  `<meta name="twitter:card" content="summary_large_image">`
].join('\n  ');
const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Tony (Haoze) Guo', alternateName: 'Haoze Guo', url: SITE,
  affiliation: {'@type': 'CollegeOrUniversity', name: 'University of Wisconsin–Madison'},
  knowsAbout: ['Human–computer interaction', 'Human–AI interaction', 'AI agents', 'Multi-agent systems', 'Natural language processing'],
  sameAs: ['https://github.com/TonyGuo30', 'https://tonyguo30.github.io/TonyGuo.github.io/']
};

const root = new URL('../dist/', import.meta.url);
const shell = await readFile(new URL('./page-shell.html', import.meta.url), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const homeMeta = meta({url: SITE, type: 'website', title: 'Tony (Haoze) Guo — Research Portfolio',
  description: 'Human–AI interaction, grounded AI agents, multi-agent systems, and trustworthy NLP.',
  image: 'assets/og/parallax.jpg', alt: 'Parallax Figure 1: the Grounding Loop connecting conversation and applications.'})
  + `\n  <script type="application/ld+json">${JSON.stringify(person)}</script>`;
const home = shell.replace('  {{BASE}}\n', '').replace('{{META}}', homeMeta).replace('{{AGENDA}}', heroAgenda).replace('{{PROJECTS}}', projectList)
  .replace('{{FOLIO}}', folio).replace('{{WORK_INDEX}}', workIndex)
  .replace('{{CONTINUATION}}', homeContinuation).replace('{{FOOTER}}', footer);
await writeFile(new URL('index.html', root), home);

for (const project of projects) {
  const path = `work/${project.id}/`;
  const caseFooter = footer.replace('class="back-to-top" href="#"', `class="back-to-top" href="${path}#main"`);
  const media = project.image || project.teaser;
  const page = shell.replace('{{BASE}}', '<base href="../../">')
    .replace('{{META}}', meta({url: `${SITE}${path}`, type: 'article', title: `${project.title} — Tony Guo’s Research Portfolio`,
      description: project.summary, image: `assets/og/${project.id}.jpg`, alt: media.alt}))
    .replace(/<title>.*?<\/title>/, `<title>${escape(project.title)} — Tony Guo’s Research Portfolio</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(project.summary)}">`)
    .replace('class="skip-link" href="#main"', `class="skip-link" href="${path}#main"`)
    .replace('<a href="#selected-work">Work</a>', '<a href="#selected-work" aria-current="location">Work</a>')
    .replace(/<main id="main"[\s\S]*?<\/main>/, `<main id="main" tabindex="-1"><div id="case-view" class="wrap">${caseStudy(project)}</div></main>`)
    .replace('{{FOOTER}}', caseFooter);
  await mkdir(new URL(path, root), { recursive: true });
  await writeFile(new URL(`${path}index.html`, root), page);
}
console.log(`Built homepage and ${projects.length} complete case-study pages.`);
