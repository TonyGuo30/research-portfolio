import { initializeNarrative } from './narrative.js?v=2';
// Progressive interactions. Content and primary navigation remain ordinary HTML.
import { initializeViewer } from './figure-viewer.js?v=folio2';
import { initializeEvidence } from './evidence.js?v=folio2';
import { addScrubbers } from './scrub.js';
let progress;
let readingFrame = 0;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function refreshReading() {
  if (readingFrame) return;
  readingFrame = requestAnimationFrame(() => {
    readingFrame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    const links = [...document.querySelectorAll('.case-toc a')];
    if (!links.length) return;
    let active = links[0];
    // Measure from where the sticky table of contents rests once stuck, not from
    // its lower position near the top of the page.
    const toc = document.querySelector('.case-toc');
    const stuckBottom = (parseFloat(getComputedStyle(toc).top) || 0) + toc.offsetHeight;
    const threshold = Math.min(toc.getBoundingClientRect().bottom, stuckBottom) + 80;
    // A chapter link scrolls its section to scroll-padding + scroll-margin, which
    // can sit below the threshold, and at the end of the page the final chapters
    // may never reach it. Count either case as reaching the section.
    const atEnd = max > 0 && scrollY >= max - 2;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    for (const link of links) {
      const section = document.getElementById(link.dataset.section);
      if (!section) continue;
      const top = section.getBoundingClientRect().top;
      const landing = padding + (parseFloat(getComputedStyle(section).scrollMarginTop) || 0) + 2;
      if (top <= Math.max(threshold, landing) || (atEnd && top < innerHeight)) active = link;
    }
    links.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}

export function initializeInteractions(projects) {

  progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);
  const copy = document.querySelector('.copy-email');
  copy?.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText('tonyguo0607@gmail.com');
      status.textContent = 'Email address copied.';
      copy.textContent = 'Copied ✓';
    } catch {
      status.textContent = 'Copy unavailable. Select the email address above to copy it.';
    }
  });
  document.querySelectorAll('.copy-cite').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const source = document.getElementById(button.dataset.copy);
      try {
        await navigator.clipboard.writeText(source.textContent);
        button.textContent = 'Copied ✓';
      } catch {
        // Fall back to selecting the citation so it can be copied manually.
        getSelection().selectAllChildren(source);
        button.textContent = 'Selected · press ⌘/Ctrl C';
      }
      setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2400);
    });
  });
  document.querySelectorAll('.case-detail').forEach(detail=>detail.addEventListener('toggle',refreshReading));
  const study = document.querySelector('.case-study');
  if (study) {
    const project = projects.find(item => item.id === study.dataset.project);
    const openDetail = initializeViewer(project);
    initializeEvidence(project);
    initializeNarrative(project,openDetail);
  }
  addScrubbers();
  addEventListener('scroll', refreshReading, {passive:true});
  addEventListener('resize', refreshReading, {passive:true});
  addEventListener('hashchange', refreshReading);
  refreshReading();
}

// The preview uses the same author and title text as the expanded citation.
for (const summary of document.querySelectorAll('.publication summary')) {
  const detail = summary.parentElement;
  const tip = document.createElement('span');
  tip.className = 'citation-preview';
  tip.setAttribute('aria-hidden','true');
  for (const selector of ['.publication-subtitle','.publication-authors']) {
    const line = document.createElement('span');
    line.textContent = detail.querySelector(selector).textContent;
    tip.append(line);
  }
  summary.append(tip);
  for (const type of ['mouseenter','focus']) summary.addEventListener(type, () => tip.hidden = false);
}

document.addEventListener('keydown',event => {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.citation-preview').forEach(tip => tip.hidden = true);
});
