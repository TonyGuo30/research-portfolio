import { projects } from '../dist/content.js';

// Each bridge asks a question that both studies address from different angles.
const bridges = {
  parallax: ['enactivecanvas', 'How much context should AI infer, and what should people choose?', 'Implicit context', 'Explicit context'],
  enactivecanvas: ['virt-lab', 'How does a shared workspace help a team coordinate?', 'Spatial cues', 'Timing cues'],
  'virt-lab': ['prediction-to-execution', 'What does it take to turn a plan into action?', 'Scheduling actions', 'Running a model'],
  'prediction-to-execution': ['hidden-in-plain-text', 'Where can a plausible answer go wrong?', 'Model specification', 'Retrieved evidence'],
  'hidden-in-plain-text': ['consentdiff', 'What can a web page hide from its readers?', 'Instructions for AI', 'Choices for people'],
  consentdiff: ['parallax', 'How can we check what an interface tells us?', 'Audit the controls', 'Trace the answer']
};

const perspectives = {
  parallax: [
    'Parallax uses PDF highlights and graph selections to infer what a researcher is working on.',
    'Researchers valued tracing answers to earlier actions but found it hard to correct misinterpretations.'
  ],
  enactivecanvas: [
    'Designers select and arrange notes on a canvas to show the AI which ideas belong together.',
    'Participants reported exploring more directions on the canvas but found it harder to combine them into one proposal.'
  ],
  'virt-lab': [
    'An event scheduler coordinates when each simulated teammate moves, speaks or acts on the shared map.',
    'Teams rescued 35 victims with the full system and 20.67 on average without the scheduler on the easy map.'
  ],
  'prediction-to-execution': [
    'The benchmark checks whether an LLM can turn its choice of predictive model into a runnable specification.',
    'Llama 3.3 70B chose the right model family in 91.3% of conditions. Only 64.7% yielded runnable specifications.'
  ],
  'hidden-in-plain-text': [
    'The benchmark plants instructions in retrieved pages and measures how often models follow them.',
    'Combined defenses reduced the rate of models following embedded instructions from 24.9% to 4.7%.'
  ],
  consentdiff: [
    'Monthly snapshots let us compare a site’s policy promises with the controls visitors can actually use.',
    'Sites with a visible “Reject all” button scored 0.12 points higher on a 0–1 policy alignment scale.'
  ]
};

export function story(project) {
  const [id, question, left, right] = bridges[project.id];
  const next = projects.find(p => p.id === id);
  function column(p, label) {
    const media = p.image || p.teaser;
    const [approach, finding] = perspectives[p.id];
    return `<div class="story-column">
      <div class="story-art"><img src="${media.preview || media.src}" width="${media.width}" height="${media.height}" alt="" loading="lazy"></div>
      <p class="story-byline">${p.number} &nbsp; / &nbsp; ${p.title}</p>
      <h3>${label}</h3>
      <div class="story-copy"><p>${approach}</p><p hidden>${finding}</p></div>
    </div>`;
  }
  return `<nav class="case-navigation story" id="compare-work" aria-label="Related work">
    <div class="story-header"><p class="eyebrow">Related work</p>
      <div class="story-toggle" role="group" aria-label="Compare projects by" hidden>
        <button type="button" aria-pressed="true">Approach</button><button type="button" aria-pressed="false">Findings</button>
      </div>
    </div>
    <h2>${question}</h2>
    <div class="story-pair" aria-live="polite" aria-atomic="true">${column(project,left)}${column(next,right)}</div>
    <a class="next-project-link" href="work/${id}/"><span>Read next</span><strong>${next.title} <span aria-hidden="true">↗</span></strong></a>
  </nav>`;
}
