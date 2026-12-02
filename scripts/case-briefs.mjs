// Findings appear beside the author's contribution before readers enter the figures.
export const briefs = {
  parallax: {
    takeaway: 'Researchers valued being able to trace an answer back to their work. Knowing when to intervene and how to correct a misunderstanding remained difficult.',
    evidenceTitle: 'How did it feel to resume a task across tools?',
    methodLabel: 'Task tracking and evidence selection',
    caveat: 'The two cohorts were small and separate. The scores are descriptive means.'
  },
  'prediction-to-execution': {
    takeaway: 'Llama 3.3 70B chose the right model family in 91.3% of conditions and produced a runnable specification in 64.7%.',
    evidenceTitle: 'Choosing a model and getting it to run',
    methodLabel: 'Benchmark design and transfer tests',
    caveat: 'The benchmark checks computational correctness. Its reference targets do not measure how well a model predicts real users.'
  },
  enactivecanvas: {
    takeaway: 'Participants described finding more directions to explore on the canvas. Bringing those branches together into a final proposal took more effort.',
    evidenceTitle: 'From exploring ideas to choosing one',
    methodLabel: 'Canvas state and the AI request',
    caveat: 'These are findings from the team’s studies. Expert ratings of design outcomes showed no detected difference between conditions.'
  },
  'virt-lab': {
    takeaway: 'In the team’s ablation study, simulated teams rescued all 35 victims with the full system, but only 20.67 on average once the event scheduler was disabled.',
    evidenceTitle: 'What the evaluations showed',
    methodLabel: 'Event scheduling and agent coordination',
    caveat: 'Ablation conditions ran three times each on the easiest map. The comparison with human teams uses the agents’ own survey answers, so it shows a gap in perceived team dynamics, not in observed behavior.'
  },
  'hidden-in-plain-text': {
    takeaway: 'Across the tested content types, the rate at which models followed embedded instructions fell from 24.9% at baseline to 4.7% with the combined defenses.',
    evidenceTitle: 'How often did the model follow a web page’s instructions?',
    methodLabel: 'Benchmark design and measurements',
    caveat: 'Attack success is scored by an automatic detector, checked against human labels (precision 0.92, recall 0.89). The estimates apply to the content types, models, and retrieval settings evaluated in OpenRAG-Soc.'
  },
  consentdiff: {
    takeaway: 'Sites with a visible “Reject all” button scored 0.12 points higher on alignment between policy promises and interface choices.',
    evidenceTitle: 'Can a visitor act on a policy promise?',
    methodLabel: 'Monthly snapshots and the alignment score',
    caveat: 'The audit measures associations between observable interface features and policy alignment, not whether visitors felt in control. Banners failed to appear in 19.0–48.0% of page loads depending on region; estimates are reweighted for this.'
  }
};
