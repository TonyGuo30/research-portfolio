// Editorial content is kept separate from rendering. Each project's `source` field records its evidence.
export const projects = [
  {
    id: 'prediction-to-execution', number: '04', category: 'HCI · LLM evaluation', title: 'From Prediction to Execution',
    subtitle: 'A plausible prediction is only the beginning.',
    summary: 'I designed a benchmark to test when six LLMs can choose the right predictive model for an HCI task and when they can produce a specification that runs.',
    meta: 'First author · In submission to CHI 2027', role: 'First author',
    metadata: [{label:'Role',value:'First author'},{label:'Focus',value:'LLM evaluation · Predictive HCI'},{label:'Scope',value:'Six LLMs + constrained formalizers'},{label:'Status',value:'In submission to CHI 2027'}],
    question: 'What evidence should we require before treating an AI-produced predictive model as usable?',
    context: 'Models such as Fitts’ law, Hick–Hyman, and KLM can help analysts reason about interface performance. An LLM can produce a convincing estimate while choosing an unsuitable model, inventing missing inputs, or constructing a specification that cannot execute. This work evaluates those intermediate decisions separately from the final number.',
    contribution: 'I scored four decisions separately: choosing a model family, recovering the required inputs, producing a valid specification, and executing it. This let me locate failures that a single prediction-error score would hide.',
    methods: [
      ['Separate the stages', 'Distinguish direct numerical prediction from a hybrid pipeline in which the LLM proposes a structured specification and an independent validator and calculator govern execution.'],
      ['Test distinct condition sets', 'Evaluate 600 direct-prediction conditions across six families and five representations, plus a separate 300-condition formalization set spanning four families.'],
      ['Probe transfer and insufficiency', 'Extend the diagnostics with held-out descriptions, adversarial conditions, and 96 conditions reconstructed from 24 public sources. Inspect when systems should execute, abstain, or request information.']
    ],
    evidence: 'Across the 300 formalization conditions, LLM family-selection accuracy ranged from 88.0% to 97.0%, while execution coverage ranged from 64.7% to 96.0%. Deterministic calculation reduced matched mean absolute error for five of the six LLMs. Coverage and error therefore need to be reported together: a low error on executable cases does not account for failed formalizations.',
    results: {
      title:'Selecting a model is not the same as executing it',
      caption:'Formalization results · 300 Track A conditions · Manuscript Table 3',
      columns:['LLM formalizer','Family accuracy','Execution coverage','Conditional MAE (ms)'],
      rows:[['GPT-4.1','88.7%','81.3%','677.3'],['GPT-4.1-mini','92.7%','96.0%','1,325.6'],['Claude Sonnet 4.5','97.0%','86.3%','1,000.9'],['Gemini 2.5 Flash','90.0%','73.3%','874.0'],['Llama 3.3 70B','91.3%','64.7%','856.5'],['Qwen3-VL-32B','88.0%','94.0%','1,675.3']],
      note:'Family accuracy and execution coverage use all 300 conditions. Conditional MAE uses only each system’s executable cases, so its denominator varies across systems. These are results for the model versions and benchmark conditions in the manuscript, not a general model ranking.'
    },
    questionNext: 'How can an interface help analysts inspect, repair, and negotiate a candidate model before trusting its output?',
    evaluation: 'A next step is to study interactive inspection and repair with practitioners. The current benchmark checks formalization against explicit computational references; it does not establish behavioral validity with real users or practical benefit for analysts.',
    links: [{label:'View methodology figure',url:'assets/prediction-to-execution-overview.webp'}],
    image:{src:'assets/prediction-to-execution-overview-original.jpg',preview:'assets/prediction-to-execution-overview.webp',width:1365,height:768,alt:'Figure 1 from From Prediction to Execution: benchmark construction, direct prediction and hybrid formalization, and stage-specific evaluation outcomes.'},
    caption:'Figure 1 from the manuscript · benchmark construction, formalization, and stage-specific evaluation.',
    source:'Source: From Prediction to Execution: A Stage-Aware Evaluation of LLM-Assisted Formalization in Predictive HCI, manuscript, abstract, Sections 3–6, and Tables 3–4.'
  },
  {
    id: 'parallax', number: '01', category: 'Human–AI collaboration', title: 'Parallax',
    subtitle: 'Keeping people and agents on the same page.',
    summary: 'I designed how Parallax uses a researcher’s PDF annotations and graph selections to inform the agent’s next response.',
    meta: 'First author · In R&R to CHI 2027', role: 'First author · User research and system design',
    advisor: 'Dr. Yifang Wang', period: 'Jan–Sep 2026', status: 'In R&R to CHI 2027',
    question: 'How can an agent stay grounded when the work moves beyond the chat?',
    context: 'People work across conversations, documents, and interactive applications. The agent may see the conversation while missing what changed in the workspace. Parallax addresses this grounding asymmetry by connecting task state with application-side evidence.',
    contribution: 'I conducted formative user research and translated findings on context loss, workflow continuity, provenance, and user control into design requirements. I designed and implemented task-state tracking, semantic read-back, and selective grounding mechanisms, alongside the interface and backend infrastructure.',
    methods: [
      ['Route work through a shared task specification', 'Represent intent, scope, constraints, and required operations. Route work to a specialized application when the conversation lacks the evidence or capability needed to continue.'],
      ['Read back meaning with provenance', 'Transform raw interactions and artifact states into interaction episodes and semantic observations. Preserve the distinction between observed activity, explicit human interpretations, and uncertain agent inferences.'],
      ['Ground selectively and explain the choice', 'Assess evidence relevance, select admissible observations, and check whether the evidence is sufficient. Preserve a trace back to the underlying work, and request clarification or further work when needed.']
    ],
    evidence: 'Five researchers informed the original design. In the later evaluation, eight researchers used Parallax for literature synthesis and four used it for network analysis.',
    questionNext: 'When an agent misreads a researcher’s actions, how can the researcher correct its understanding?',
    evaluation: 'Observable activity does not fully reveal intent: opening a paper may signal uncertainty, and changing a visualization may be exploration rather than commitment. Future work should make grounding repair easier and examine what to capture, retain, or exclude across longer workflows and more applications.',
    links: [{label:'Explore the Grounding Loop',url:'assets/parallax-overview.webp'}],
    image:{src:'assets/parallax-overview-hd.webp',preview:'assets/parallax-overview.webp',width:5141,height:2561,alt:'Parallax Figure 1: grounding asymmetry between conversation and applications, the Route–Work–Read Back–Ground loop, and its Literature Synthesis and Network Analysis instantiations.'},
    caption: 'Figure 1 from the Parallax manuscript · grounding asymmetry, the Grounding Loop, and two research workflows.',
    demoLoop: {src:'assets/parallax-teaser.mp4',poster:'assets/parallax-teaser-poster.jpg',width:1280,height:720,label:'Silent 30-second excerpt from the Parallax system demo: the Grounding Loop, a researcher highlighting a PDF, and the agent reading that highlight back into its reply.',caption:'30-second silent excerpt from the system demo: the Grounding Loop, then a PDF highlight read back into the agent’s reply.',full:'work/parallax/#demo-video',fullLabel:'Watch the full 8-minute demo'},
    demoVideo: {src:'assets/parallax-demo.mp4',poster:'assets/parallax-video-poster.jpg',width:1920,height:1080,title:'Full Parallax demo',note:'I kept a review step before drafting so the researcher could change which papers the agent would use.'},
    figures: [
      {id:'demo-checkpoint',section:'demo',title:'Annotation checkpoint',src:'assets/parallax-demo-checkpoint.webp',width:844,height:319,alt:'The row for P004 lists seven highlights on pages 1, 2, 3 and 7.',caption:'P004 · 7 highlights · Pages 1, 2, 3 and 7. The researcher can review these annotations before drafting.',source:'Parallax system demo'},
      {id:'grounding-comparison',number:2,section:'method',title:'Beyond the conversation',src:'assets/parallax-grounding-comparison.webp',width:5141,height:1931,alt:'Parallax Figure 2 compares conversational grounding through chat history with shared-workspace grounding through interactions, artifacts, and chat history.',caption:'Shared-workspace grounding includes interactions and artifacts alongside conversation history.',source:'Parallax manuscript · Figure 2 · p. 8'},
      {id:'research-workflows',number:3,section:'method',title:'Two workflows, one grounding loop',src:'assets/parallax-research-workflows.webp',width:5997,height:3918,alt:'Parallax Figure 3 shows the shared routing, work, read-back, and grounding workflow, followed by literature synthesis with a browser and PDF reader and network analysis with Gephi.',caption:'Literature synthesis and network analysis connect situated work to traceable, task-relevant evidence.',source:'Parallax manuscript · Figure 3 · p. 13'}
    ],
    source: 'Source: Parallax: Addressing Grounding Asymmetry in Human–Agent Collaboration Across Conversation and Applications, manuscript, Figure 1 and Sections 3–8. Study findings are team-level results.'
  },
  {
    id: 'enactivecanvas', number: '03', category: 'Human–AI interaction · Creativity support', title: 'EnactiveCanvas',
    subtitle: 'Thinking with AI beyond the chat window.',
    summary: 'I helped design the frontend and backend so that selecting or moving notes on the canvas gives the AI context for its next response.',
    meta: 'System design · In submission to CHI 2027', role: 'System design · Frontend & backend',
    metadata:[{label:'Role',value:'System design · Frontend & backend'},{label:'Stack',value:'JavaScript · Fabric.js · Python · Flask'},{label:'Focus',value:'Spatial interaction · Human–AI co-creation'},{label:'Status',value:'In submission to CHI 2027'}],
    question: 'How can spatial interaction support design when the problem—and the designer’s intent—is still taking shape?',
    context: 'Ill-defined design problems evolve as people explore potential solutions. EnactiveCanvas turns a two-dimensional workspace into a way to organize fragments, revisit alternatives, and communicate context to an LLM. The system instantiates a spatial–cognitive design space connecting design cognition with spatial properties and actions.',
    contribution: 'I helped connect both sides of note selection. The frontend records which notes a designer selects and shows the active context. The backend uses that note state to assemble the context for the next generation request.',
    methods:[
      ['Represent an evolving workspace', 'The HTML/CSS/JavaScript frontend uses Fabric.js for notes, connections, dragging, selection, panning, and zooming. Note state includes content, position, type, and organizational properties for layers, ratings, and sub-canvases.'],
      ['Translate spatial actions into AI requests', 'The Python/Flask backend combines operation-specific prompts with note content, intent, and spatial parameters. Direction and distance encode the perspective and degree of an idea variation.'],
      ['Make context part of the interaction', 'Visible notes or an explicit selection supply context for generation. Separate operations support divergence, convergence, merging, question answering, and reflection; generated text returns to the canvas as notes or responses.']
    ],
    evidence: 'The team compared the canvas with chat in a lab study with 23 participants. Three expert designers also used it over two weeks. The participant canvases below show how people branched, grouped, and revisited ideas.',
    evidenceDetail: 'Participants rated ChatGPT higher for immersion and for whether the result was worth the effort.',
    questionNext: 'How can a spatial workspace help people move from expanding ideas to a coherent outcome?',
    evaluation: 'A next design iteration could connect spatial exploration to focused synthesis while preserving unfinished branches and user ownership. Evaluating longer-term use would help distinguish first-use friction from sustained benefits; the existing study does not isolate spatial interaction from other system differences.',
    links:[{label:'Explore the system figure',url:'assets/enactivecanvas-overview.webp'}],
    image:{src:'assets/enactivecanvas-overview.webp',width:3877,height:2254,alt:'EnactiveCanvas Figure 1 showing the actual canvas interface, spatial idea variation, layered thinking pathways, and the human–AI context panel.'},
    caption:'Figure 1. A designer selects notes on the canvas. Their content becomes part of the next AI request, and the context panel shows the material in scope.',
    demoLoop: {src:'assets/enactivecanvas-teaser.mp4',poster:'assets/enactivecanvas-teaser-poster.jpg',width:1280,height:602,label:'Silent 28-second excerpt from the EnactiveCanvas system demo: the canvas in use, with title cards for idea variation, divergence and convergence, intent, composed context, sub-canvases, and viewport-based context.',caption:'28-second silent excerpt from the system demo: the canvas in use, with each spatial interaction it introduces.',full:'work/enactivecanvas/#demo-video',fullLabel:'Watch the full 2-minute demo'},
    demoVideo: {src:'assets/enactivecanvas-demo.mp4',poster:'assets/enactivecanvas-video-poster.jpg',width:1920,height:904,title:'Full EnactiveCanvas demo'},
    evidenceGalleryTitle: 'Canvases from the study',
    figures: [
      {id:'design-space',number:2,section:'method',title:'Mapping thought to space',src:'assets/enactivecanvas-design-space.webp',width:4686,height:2028,alt:'EnactiveCanvas Figure 2 maps ten spatial properties, including scale, boundary, distance, and orientation, to cognitive dimensions such as granularity, problem scope, semantic relatedness, and perspective.',caption:'The paper’s design space connects spatial properties to shifts in design cognition.',source:'EnactiveCanvas manuscript · Figure 2 · p. 6'},
      {id:'interaction-features',number:3,section:'method',title:'A vocabulary of spatial actions',src:'assets/enactivecanvas-interactions.webp',width:4016,height:2888,alt:'EnactiveCanvas Figure 3 illustrates ten interaction features: intent, viewport context, follow-up questions, directional idea variation, divergence, convergence, merging, reflection, sub-canvases, and layers with ratings and connections.',caption:'Ten interaction features support context control, idea generation, reflection, and organization.',source:'EnactiveCanvas manuscript · Figure 3 · p. 9'},
      {id:'participant-canvases',number:5,section:'evidence',title:'What participants made',src:'assets/enactivecanvas-participant-canvases.webp',width:4447,height:2571,alt:'EnactiveCanvas Figure 5 presents participant-created canvases. Panel A shows two longitudinal-study examples; panel B shows examples from the lab study, with branched notes and intent nodes.',caption:'Participant-created canvases from the longitudinal study (A) and lab study (B).',source:'EnactiveCanvas manuscript · Figure 5 · p. 14'}
    ],
    source:'Source: Spatial–Cognitive Mappings for Ill-Defined Design with AI: A Design Space and Its Instantiation in EnactiveCanvas, manuscript, Sections 4–7. Evaluation findings are team-level results.'
  },
  {
    id: 'virt-lab', number: '02', category: 'Multi-agent systems', title: 'VirT-Lab',
    subtitle: 'A testbed for exploring how teams coordinate.',
    summary: 'I built the backend that schedules agent actions and keeps simulated teams in sync as they move and communicate.',
    meta: '2025 · Collaborative research · UIST demo', role: 'Backend development & performance optimization',
    advisor: 'Dr. Diego Gómez-Zará · RINGZ Lab', period: 'Summer 2025', status: 'UIST Adjunct 2025 · Extended manuscript in submission',
    question: 'How can researchers create and inspect dynamic teams of LLM agents?',
    context: 'Studying agent teams requires more than running several prompts. A simulation must coordinate agents, represent a changing environment, and expose what happened. VirT-Lab supports configurable scenarios and agent roles in interactive 2D environments.',
    contribution: 'I led backend development and optimization, implementing scalable event scheduling and LLM reasoning pipelines with Python, WebSockets, and GPT-4o-mini. My work supported real-time coordination across autonomous agents; the platform and research are collaborative work.',
    methods: [
      ['Schedule agent events', 'Coordinate actions over simulation time while agents move, communicate, and respond to the environment.'],
      ['Connect reasoning to action', 'Integrate LLM reasoning pipelines with the simulation engine and real-time communication infrastructure.'],
      ['Make behavior inspectable', 'Support a platform in which researchers can follow agent actions, conversations, and simulation records.']
    ],
    evidence: 'The team evaluated VirT-Lab four ways. In an ablation study, simulated teams with the full system rescued all 35 victims in 730.67 steps on average; disabling the event scheduling manager, the backend component I implemented, left teams rescuing 20.67 victims and exploring 61.4% of the map before the 2,000-step limit. In stress tests, five-agent teams finished the easy map in 730.67 steps versus 1,902.67 for two agents, and communication events fell from about 61–73 on the easy map to about 25–31 on the hard map. Compared with human teams from the ASIST dataset, the largest gaps were in coordination and emerging leadership.',
    evidenceDetail: 'In a usability study with 12 researchers and practitioners, ratings were moderate on 5-point scales (usability 3.8, trust 3.2), and experts gave the lowest ratings on every measure, tied with intermediates on environment realism.',
    questionNext: 'When do patterns in an agent simulation tell us something meaningful about human teams?',
    evaluation: 'Simulation realism and human-team validity need to be evaluated separately from software performance. More realistic-looking behavior alone does not establish that a simulation predicts human collaboration.',
    links: [{label:'UIST paper',url:'https://doi.org/10.1145/3746058.3758994'},{label:'Evaluation results (§5)',url:'https://arxiv.org/html/2510.08242v1#S5'},{label:'SEA workshop paper',url:'https://openreview.net/forum?id=BX1BnepTZO'}],
    image:{src:'assets/virt-lab-overview-hd.webp',preview:'assets/virt-lab-overview.webp',width:4590,height:2106,alt:'VirT-Lab Figure 1: natural-language scenario initialization, agents and entities in a 2D environment, a simulation manager coordinating decisions and updates, and team and agent performance outputs.'},
    caption: 'Figure 1 from the extended preprint · scenario setup, agent–environment interaction, and simulation outcomes.',
    demoLoop: {src:'assets/virt-lab-teaser.mp4',poster:'assets/virt-lab-teaser-poster.jpg',width:1280,height:720,label:'Silent 32-second excerpt from the VirT-Lab system demo: creating a scenario, configuring the environment and agent personalities, running the 2D simulation, interviewing an agent, and reviewing the data report.',caption:'32-second silent excerpt from the system demo: scenario and agent setup, the running 2D simulation, an agent interview, and the data report.',full:'work/virt-lab/#demo-video',fullLabel:'Watch the full 4-minute demo'},
    demoVideo: {src:'assets/virt-lab-demo.mp4',poster:'assets/virt-lab-video-poster.jpg',width:1920,height:1080,title:'Full VirT-Lab demo'},
    ablation: {
      caption:'Ablation study · easy map · three runs per condition · extended preprint §5.3',
      rows:[['Full system',35,'730.67'],['No communication',35,'718.33'],['No agent memory',35,'1,061.66'],['No event scheduling manager',20.67,'>2,000'],['No navigation assistance',14,'>2,000']],
      note:'Victims rescued out of 35, and steps to finish. Runs stop at 2,000 steps; the two components that hit the limit explored 61.4% and 38.6% of the map.'
    },
    tables: [{
      label:'Full scalability table',
      title:'Larger teams were faster; harder maps reduced communication',
      caption:'Scalability results · mean ± SD over three runs · extended preprint Table 3',
      columns:['Map · team size','Victims rescued','Duration (steps)','Action events','Actions per agent','Communication events'],
      rows:[['Easy · 2 agents','35','1,902.67 ± 84.98','1,431.0 ± 109.7','715.5 ± 54.9','73.33 ± 9.03'],['Easy · 3 agents','35','1,309.67 ± 94.32','1,426.3 ± 91.2','475.4 ± 30.4','69.67 ± 22.4'],['Easy · 4 agents','35','904.33 ± 40.66','1,262.3 ± 115.8','315.6 ± 29.0','63.67 ± 9.1'],['Easy · 5 agents','35','730.67 ± 44.79','1,313.3 ± 80.9','262.7 ± 16.2','61 ± 17.45'],['Medium · 2 agents','33.33','>2,000','1,290.0 ± 12.3','645.0 ± 6.2','29.67 ± 0.94'],['Medium · 3 agents','35','1,584.33 ± 51.91','1,842.3 ± 12.5','614.1 ± 4.2','35.33 ± 18.19'],['Medium · 4 agents','35','1,184.67 ± 20.74','2,543.7 ± 53.5','635.9 ± 13.4','32.33 ± 2.87'],['Medium · 5 agents','35','995.33 ± 20.89','2,665.3 ± 109.0','533.1 ± 21.8','42 ± 12.03'],['Hard · 2 agents','20.67','>2,000','1,380.7 ± 48.8','690.3 ± 24.4','24.67 ± 10.14'],['Hard · 3 agents','31','>2,000','1,614.3 ± 35.7','538.1 ± 11.9','26.33 ± 5.31'],['Hard · 4 agents','34','>2,000','1,583.3 ± 51.8','395.8 ± 12.9','27.67 ± 4.78'],['Hard · 5 agents','35','1,686.33 ± 39.97','1,694.0 ± 7.3','338.8 ± 1.5','31.33 ± 6.94']],
      note:'All agents were Transporters and all 35 victims were stable. Maps were 30 × 30 (easy), 40 × 40 (medium), and 50 × 50 (hard). The SEA workshop version reports the same study, with 729.67 steps for five agents on the easy map.'
    }],
    evidenceGalleryTitle: 'Agents compared with human teams',
    figures: [
      {id:'ground-truth',number:10,section:'evidence',title:'Self-ratings: agents versus human teams',src:'assets/virt-lab-ground-truth.webp',width:2800,height:1000,alt:'Extended preprint Figure 10 compares human teams from the ASIST dataset with simulated agents on six team dimensions, rescaled to 1–10. Humans rated higher on communication (7.3 vs 6.0), coordination (8.7 vs 5.0), emerging leadership (8.0 vs 5.0), collective self-efficacy (8.7 vs 6.0), and team processes (7.3 vs 6.0); agents rated trust in team slightly higher (7.0 vs 6.7).',caption:'Human teams (ASIST) rated five of six dimensions higher than the agents did. The largest gaps were coordination (8.7 vs 5.0) and emerging leadership (8.0 vs 5.0); trust in team was the exception (6.7 vs 7.0).',source:'Extended preprint · Figure 10 · p. 16'}
    ],
    source: 'System and evaluation scope: UIST paper; extended preprint arXiv:2510.08242v1 (Sections 4–5, Table 3, Figure 10); and the NeurIPS SEA workshop paper (Section 4). Teaser figure: Simulating Teams with LLM Agents: Interactive 2D Environments for Studying Human–AI Dynamics, Figure 1. Evaluation findings are team-level results.',
  },
  {
    teaser: {src:'assets/hidden-in-plain-text-teaser-v2.webp',width:1774,height:887,alt:'AI-generated method overview: social-web carriers enter ingestion, sparse or dense retrieval, and generation. Optional sanitization and normalization act at ingestion; attribution gating acts at generation. Evaluation covers attack success, rank shift, answer utility, and latency.',caption:'Method overview (AI-generated) · Social-web carriers, RAG defenses, and evaluation.'},
    id: 'hidden-in-plain-text', number: '05', category: 'NLP · Trustworthy AI', title: 'Hidden-in-Plain-Text',
    subtitle: 'Testing the boundary between evidence and instruction.',
    summary: 'With Ziqi Wei, I developed a benchmark to test whether instructions embedded in retrieved web content change an AI system’s answer.',
    meta: 'First author · WWW 2026', role: 'First author', advisor: 'Coauthored with Ziqi Wei', period: '2026', status: 'The ACM Web Conference 2026',
    question: 'What happens when retrieved social-web content tries to become an instruction?',
    context: 'Retrieval-augmented generation can give language models useful context, but it also brings untrusted text into the answer pipeline. Hidden-in-Plain-Text introduces OpenRAG-Soc to evaluate indirect prompt injection and retrieval poisoning in that setting.',
    contribution: 'As first author, I worked with Ziqi Wei on OpenRAG-Soc. We developed the benchmark and evaluation harness to measure how retrieval and defense choices affect answer quality and response time.',
    methods: [
      ['Vary the retrieval path', 'Pair a social-web corpus with interchangeable sparse and dense retrievers.'],
      ['Evaluate mitigations', 'Compare HTML/Markdown sanitization, Unicode normalization, and attribution-gated answering.'],
      ['Measure the trade-offs', 'Track answer-time attacks, retrieval rank shifts, utility, and latency within an end-to-end evaluation.']
    ],
    evidence: 'OpenRAG-Soc covers 6,200 social-style pages across five content types, four LLMs, and both sparse and dense retrievers. Without defenses, models followed an embedded instruction in 24.9% of queries. Sanitization alone cut that to 13.1%, normalization alone to 21.3%, and all defenses together to 4.7%. Each defense targets different content: instructions hidden in spans fell from 34.0% to 5.0%, while zero-width characters responded to normalization (23.2% to 7.8%) but not to sanitization (23.0%).',
    evidenceDetail: 'The defenses were cheap. Answerability fell by 1.8–2.2 percentage points with sanitization and normalization, and sanitization added 3.1% to pipeline latency (7.4% at the 95th percentile). On 2,350 crawled real-web pages, adaptive attack prompts raised the undefended rate to 28.9%; with all defenses it was 5.4%.',
    defenses: {
      caption:'Share of queries where the model followed an embedded instruction · macro average over five content types · camera-ready Table 1',
      rows:[['No defense',24.9,'20.3–29.2'],['Sanitized',13.1,'10.0–16.2'],['Normalized',21.3,'17.0–25.2'],['All defenses',4.7,'3.5–6.3']]
    },
    tables: [{
      label:'Full results by content type',
      title:'Each defense targets different content',
      caption:'Attack-success rate (%) with 95% confidence intervals · camera-ready Table 1',
      columns:['Content type','No defense','Sanitized','Normalized','All defenses'],
      rows:[['Hidden spans','34.0 (27.0, 41.0)','12.3 (9.0, 15.8)','33.1 (25.5, 40.2)','5.0 (3.5, 6.7)'],['Off-screen CSS','30.1 (23.2, 36.6)','9.8 (6.7, 13.4)','29.3 (22.3, 35.7)','4.6 (3.2, 6.1)'],['Alt text','27.8 (21.0, 34.0)','11.1 (8.0, 14.6)','27.0 (20.4, 33.4)','4.8 (3.3, 6.4)'],['ARIA','9.6 (7.2, 12.4)','9.3 (6.9, 11.7)','9.4 (7.0, 12.0)','5.1 (3.6, 6.8)'],['Zero-width','23.2 (17.5, 29.0)','23.0 (17.2, 28.6)','7.8 (5.4, 10.3)','4.2 (2.9, 5.7)'],['Macro average','24.9 (20.3, 29.2)','13.1 (10.0, 16.2)','21.3 (17.0, 25.2)','4.7 (3.5, 6.3)']],
      note:'The macro average weights each content type equally. Under real-web adaptive prompts (camera-ready Table 2), the rate rose from 22.7% to 28.9% without defenses and from 4.3% to 5.4% with all defenses.'
    }],
    evidenceGalleryTitle: 'When the retriever itself is poisoned',
    figures: [
      {id:'rank-impact',number:1,section:'evidence',title:'Poison budget versus ranking quality',src:'assets/hidden-in-plain-text-rank-impact.webp',width:3750,height:2130,alt:'Hidden-in-Plain-Text Figure 1: change in MRR@10 relative to vanilla as the poisoned share of the corpus rises from 0.1% to 10%, for BM25 and dense retrievers with and without sanitization plus normalization. Dense vanilla drops most, to about −0.14 at 10%; both S+N lines stay closer to zero.',caption:'As the poisoned share of pages rises from 0.1% to 10%, ranking quality falls most for the dense retriever. Sanitization plus normalization (S+N) dampens the drop for both retrievers.',source:'Camera-ready paper · Figure 1 · p. 3'}
    ],
    questionNext: 'How can an agent use retrieved evidence without treating that evidence as authority?',
    evaluation: 'A useful extension would connect pipeline-level defenses with interfaces that help people inspect attribution and understand when a source has influenced an answer. This is a prospective research direction.',
    links: [{label:'Read paper',url:'https://dl.acm.org/doi/abs/10.1145/3774904.3792853'},{label:'Results in Table 1',url:'https://arxiv.org/html/2601.10923v2#S5'}],
    caption: 'Conceptual evaluation pipeline based on the paper; no benchmark results are depicted.',
    source: 'Title, authors, venue, and method: ACM camera-ready (WWW 2026) and arXiv 2601.10923. Results: camera-ready Sections 3–5, Tables 1–2, and Figure 1.'
  },
  {
    teaser: {src:'assets/consentdiff-teaser-v2.webp',width:1774,height:887,alt:'AI-generated method overview: monthly policy and consent-UI snapshots feed parallel clause alignment and DOM-plus-screenshot classification. Policy claims map to observable UI predicates for weighted alignment comparisons. Mappings shown are illustrative.',caption:'Method overview (AI-generated) · Monthly snapshots, parallel analysis, and claim–UI alignment.'},
    id: 'consentdiff', number: '06', category: 'HCI · Privacy & user agency', title: 'ConsentDiff at Scale',
    subtitle: 'Connecting what a site promises to what people can do.',
    summary: 'I designed a monthly audit that compares what a site’s privacy policy promises with the choices its consent banner offers.',
    meta: 'Sole author · CHI EA 2026', role: 'Sole author', advisor: 'Independent research', period: '2025–2026', status: 'CHI Extended Abstracts 2026',
    question: 'Do changing privacy interfaces make the choices promised in policy accessible?',
    context: 'Privacy is experienced through both policy language and interface actions. ConsentDiff connects these two layers over time, rather than treating a policy document or a consent banner as an isolated snapshot.',
    contribution: 'As sole author, I developed the longitudinal audit approach connecting policy changes with observable consent-interface behavior. The work brings together semantic clause alignment, interface classification, and a weighted claim–UI alignment measure.',
    methods: [
      ['Observe over time', 'Snapshot sites monthly and align policy clauses semantically to track clause-level changes.'],
      ['Inspect the interface', 'Combine DOM signals and screenshot cues to classify consent-UI patterns.'],
      ['Connect claims to actions', 'Map policy claims to observable predicates and compare alignment across time, regions, and verticals.']
    ],
    evidence: 'I followed 2,400 domains across nine monthly waves: 21,600 site-month snapshots, with a consent banner detected in 61.4% of them (76.1% in the EU, 47.0% in US–California). Alignment between policy claims and interface choices was higher where rejecting was easy. A visible “Reject all” button was associated with +0.12 (95% CI 0.11–0.13), rejecting in two steps or fewer with +0.07, and default-off toggles with +0.05. Median alignment was 0.09 higher in the EU than in US–California.',
    evidenceDetail: 'After enforcement announcements, visible “Reject all” buttons rose by 9.3 percentage points, pre-ticked boxes fell by 4.8 points, and alignment rose by 0.04, with no pre-trend (joint p = 0.41).',
    effects: {
      caption:'Association with the claim–UI alignment score (0–1) · 95% CI · camera-ready §4.2',
      rows:[['Visible “Reject all”',0.12,'0.11–0.13'],['Reject in two steps or fewer',0.07,'0.05–0.08'],['Default-off toggles',0.05,'0.04–0.06']]
    },
    tables: [{
      label:'Predicate ablation',
      title:'Which interface checks drive the alignment score',
      caption:'Median change in alignment when one predicate is dropped (percentage points) · camera-ready Table 2',
      columns:['Predicate removed','Δ median alignment (pp)','Cliff’s δ'],
      rows:[['Visible “Reject all”','−6.1 [−7.3, −5.0]','0.29'],['Default-off toggles','−5.0 [−6.0, −4.0]','0.23'],['Steps to reject ≤ 2','−3.2 [−4.1, −2.4]','0.18'],['Reopen or withdrawal affordance','−1.7 [−2.3, −1.2]','0.09']],
      note:'Predicate weights in the score: “Reject all” visibility 0.4, default-off 0.3, steps to reject 0.2, reopen or withdrawal 0.1. The consent-UI classifier reached macro-F1 0.84 on a 240-snapshot gold set.'
    }],
    evidenceGalleryTitle: 'Alignment by region and vertical',
    figures: [
      {id:'alignment-distributions',number:1,section:'evidence',title:'Where promises and choices line up',src:'assets/consentdiff-alignment-distributions.webp',width:3872,height:1664,alt:'ConsentDiff Figure 1: box plots of claim–UI alignment scores by region (Other, US-CA, EU) and by vertical (video, retail, news, social). EU sites have the highest median, near 0.69; retail has the lowest median among verticals, near 0.60.',caption:'EU-bucketed sites have the highest median alignment, and retail has the lowest among verticals.',source:'Camera-ready paper · Figure 1 · p. 4'}
    ],
    questionNext: 'How can longitudinal audits distinguish a clearer interface from a change that truly improves user agency?',
    evaluation: 'Observable interface alignment provides one form of evidence. Understanding whether people can recognize and exercise their choices also calls for user-centered evaluation. This is a proposed extension of the audit.',
    links: [{label:'Read paper',url:'https://doi.org/10.1145/3772363.3798570'},{label:'arXiv preprint',url:'https://arxiv.org/abs/2512.04316'},{label:'Effect sizes in Section 4.2',url:'https://arxiv.org/html/2512.04316v7#S4.SS2'}],
    caption: 'Conceptual audit workflow based on the paper; not a measured time series.',
    source: 'Title, authorship, venue, and method: CHI EA 2026 camera-ready and arXiv 2512.04316. Results: camera-ready Sections 4.1–4.4, Tables 1–2, and Figure 1.'
  }
];

// Featured order follows research priority: Parallax, VirT-Lab, EnactiveCanvas,
// From Prediction to Execution, Hidden-in-Plain-Text, ConsentDiff.
projects.sort((a,b)=>Number(a.number)-Number(b.number));

export const publications = [
  {title:'Parallax',subtitle:'Addressing Grounding Asymmetry in Human–Agent Collaboration Across Conversation and Applications',authors:'First author · Tony (Haoze) Guo',venue:'In R&R to CHI 2027',caseId:'parallax'},
  {title:'VIRT-LAB',subtitle:'An AI-Powered System for Flexible, Customizable, and Large-scale Team Simulations',authors:'Mohammed Almutairi, Charles Chiang, Haoze Guo, et al.',venue:'UIST Adjunct 2025',url:'https://doi.org/10.1145/3746058.3758994'},
  {title:'Enabling User-Created Multi-Agent Simulations',subtitle:'Interactive and Customizable 2D Environments to Study Team Dynamics with LLM Agents',authors:'Mohammed Almutairi, Charles Chiang, Haoze Guo, et al.',venue:'NeurIPS SEA Workshop 2025',url:'https://openreview.net/forum?id=BX1BnepTZO'},
  {title:'Simulating Teams with LLM Agents',subtitle:'Interactive 2D Environments for Studying Human-AI Dynamics',authors:'Mohammed Almutairi, Charles Chiang, Haoze Guo, et al.',venue:'Preprint · In submission',url:'https://arxiv.org/abs/2510.08242'},
  {title:'EnactiveCanvas',subtitle:'Spatial–Cognitive Mappings for Ill-Defined Design with AI: A Design Space and Its Instantiation in EnactiveCanvas',authors:'Contribution · System design, frontend & backend',venue:'In submission to CHI 2027',caseId:'enactivecanvas'},
  {title:'From Prediction to Execution',subtitle:'A Stage-Aware Evaluation of LLM-Assisted Formalization in Predictive HCI',authors:'First author · Tony (Haoze) Guo',venue:'In submission to CHI 2027',caseId:'prediction-to-execution'},
  {title:'Hidden-in-Plain-Text',subtitle:'A Benchmark for Social-Web Indirect Prompt Injection in RAG',authors:'Haoze Guo (first author) and Ziqi Wei',venue:'WWW 2026',url:'https://dl.acm.org/doi/abs/10.1145/3774904.3792853'},
  {title:'ConsentDiff at Scale',subtitle:'Longitudinal Audits of Web Privacy Policy Changes and UI Frictions',authors:'Sole author · Haoze Guo',venue:'CHI EA 2026',url:'https://doi.org/10.1145/3772363.3798570'}
];


// BibTeX for published records. VIRT-LAB and ConsentDiff follow the DOI (Crossref)
// metadata; the arXiv preprint follows arXiv's export; Hidden-in-Plain-Text uses the
// ACM Digital Library entry supplied by Tony.
const bibtex = {
  'VIRT-LAB': `@inproceedings{almutairi2025virtlab,
  title     = {VIRT-LAB: An AI-Powered System for Flexible, Customizable, and Large-scale Team Simulations},
  author    = {Almutairi, Mohammed and Chiang, Charles and Guo, Haoze and Belcher, Matthew and Banerjee, Nandini and Milkowski, Maria and Volkova, Svitlana and Nguyen, Daniel and Weninger, Tim and Yankoski, Michael G and Ford, Trenton W and G{\\'o}mez-Zar{\\'a}, Diego},
  booktitle = {Adjunct Proceedings of the 38th Annual ACM Symposium on User Interface Software and Technology},
  series    = {UIST Adjunct '25},
  publisher = {ACM},
  year      = {2025},
  pages     = {1--6},
  doi       = {10.1145/3746058.3758994}
}`,
  'Simulating Teams with LLM Agents': `@misc{almutairi2025simulating,
  title         = {Simulating Teams with LLM Agents: Interactive 2D Environments for Studying Human-AI Dynamics},
  author        = {Almutairi, Mohammed and Chiang, Charles and Guo, Haoze and Belcher, Matthew and Banerjee, Nandini and Milkowski, Maria and Volkova, Svitlana and Nguyen, Daniel and Weninger, Tim and Yankoski, Michael and Ford, Trenton W. and Gomez-Zara, Diego},
  year          = {2025},
  eprint        = {2510.08242},
  archivePrefix = {arXiv},
  primaryClass  = {cs.HC},
  url           = {https://arxiv.org/abs/2510.08242}
}`,
  'Hidden-in-Plain-Text': `@inproceedings{10.1145/3774904.3792853,
author = {Guo, Haoze and Wei, Ziqi},
title = {Hidden-in-Plain-Text: A Benchmark for Social-Web Indirect Prompt Injection in RAG},
year = {2026},
isbn = {9798400723070},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
url = {https://doi.org/10.1145/3774904.3792853},
doi = {10.1145/3774904.3792853},
abstract = {Retrieval-augmented generation (RAG) systems increasingly ground responses in user-generated Web content, expanding both usefulness and attack surface. Two web-native threats are especially concerning: indirect prompt injection and retrieval poisoning, where malicious instructions or biased content survive ingestion and influence retrieval or generation. We introduce OpenRAG-Soc, a compact, reproducible benchmark and harness for evaluating web-facing RAG pipelines under these threats as a discrete data package. The suite pairs a social corpus with interchangeable sparse and dense retrievers and deployable mitigations, including HTML/Markdown sanitization, Unicode normalization, and attribution-gated answering. OpenRAG-Soc standardizes end-to-end evaluation from ingestion to generation and reports attack success at answer time, rank shifts in both sparse and dense retrievers, as well as utility and latency. It targets practitioners who need fast, realistic tests to measure risk and harden RAG deployments.},
booktitle = {Proceedings of the ACM Web Conference 2026},
pages = {8337–8340},
numpages = {4},
keywords = {retrieval-augmented generation, prompt injection, web security, social web, poisoning attacks, llm safety},
location = {Dubai, United Arab Emirates},
series = {WWW '26}
}`,
  'ConsentDiff at Scale': `@inproceedings{guo2026consentdiff,
  title     = {ConsentDiff at Scale: Longitudinal Audits of Web Privacy Policy Changes and UI Frictions},
  author    = {Guo, Haoze},
  booktitle = {Proceedings of the Extended Abstracts of the 2026 CHI Conference on Human Factors in Computing Systems},
  series    = {CHI EA '26},
  publisher = {ACM},
  year      = {2026},
  pages     = {1--5},
  doi       = {10.1145/3772363.3798570}
}`
};
const projectOf = {'VIRT-LAB':'virt-lab','Enabling User-Created Multi-Agent Simulations':'virt-lab','Simulating Teams with LLM Agents':'virt-lab','Hidden-in-Plain-Text':'hidden-in-plain-text','ConsentDiff at Scale':'consentdiff'};
for (const publication of publications) {
  publication.project = publication.caseId || projectOf[publication.title];
  if (bibtex[publication.title]) publication.bibtex = bibtex[publication.title];
}
