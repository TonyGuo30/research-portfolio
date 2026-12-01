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
    image:{src:'assets/prediction-to-execution-overview.webp',width:1365,height:768,alt:'Figure 1 from From Prediction to Execution: benchmark construction, direct prediction and hybrid formalization, and stage-specific evaluation outcomes.'},
    caption:'Figure 1 from the manuscript · benchmark construction, formalization, and stage-specific evaluation.',
    source:'Source: From Prediction to Execution: A Stage-Aware Evaluation of LLM-Assisted Formalization in Predictive HCI, supplied manuscript, abstract, Sections 3–6, and Tables 3–4. First-author role and CHI 2027 submission status confirmed by Tony.'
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
    image:{src:'assets/parallax-overview.webp',width:1740,height:874,alt:'Parallax Figure 1: grounding asymmetry between conversation and applications, the Route–Work–Read Back–Ground loop, and its Literature Synthesis and Network Analysis instantiations.'},
    caption: 'Figure 1 from the Parallax manuscript · grounding asymmetry, the Grounding Loop, and two research workflows.',
    demoLoop: {src:'assets/parallax-teaser.mp4',poster:'assets/parallax-teaser-poster.jpg',width:1280,height:720,label:'Silent 30-second excerpt from the Parallax system demo: the Grounding Loop, a researcher highlighting a PDF, and the agent reading that highlight back into its reply.',caption:'30-second silent excerpt from the system demo: the Grounding Loop, then a PDF highlight read back into the agent’s reply.',full:'work/parallax/#demo-video',fullLabel:'Watch the full 8-minute demo'},
    figures: [
      {id:'demo-highlight',section:'walkthrough',focus:{crop:[0,228,724,174],box:[7,270,704,61],references:[['highlights a caption',55]]},title:'Highlight',src:'assets/parallax-demo-highlight.webp',width:724,height:466,alt:'A yellow highlight covers a chart caption on page 2 in Zotero, with a comment being entered below it.',caption:'In Zotero, the researcher highlights a caption about growth in human–AI research and begins a note on the passage.',source:'Parallax system demo'},
      {id:'demo-checkpoint',section:'walkthrough',focus:{crop:[0,23,844,115],box:[3,93,838,40],references:[['P004',36],['seven highlights',378],['page 2',500]]},title:'Read back',src:'assets/parallax-demo-checkpoint.webp',width:844,height:319,alt:'The Annotation Checkpoint lists the survey as P004 with seven highlights on pages 1, 2, 3, and 7.',caption:'Back in Parallax, the survey appears as P004 with seven highlights, including evidence from page 2.',source:'Parallax system demo'},
      {id:'demo-reply',section:'walkthrough',focus:{crop:[0,43,844,139],box:[15,88,807,57],references:[['six annotated papers',423]]},title:'Respond',src:'assets/parallax-demo-reply.webp',width:844,height:219,alt:'The researcher asks what to do next. The reply recommends synthesis because six selected papers have annotations, and asks for an evidence and outline review.',caption:'Asked what to do next, Parallax recommends reviewing the six annotated papers and confirming the outline before drafting.',source:'Parallax system demo'},
      {id:'grounding-comparison',number:2,section:'method',title:'Beyond the conversation',src:'assets/parallax-grounding-comparison.webp',width:1732,height:689,alt:'Parallax Figure 2 compares conversational grounding through chat history with shared-workspace grounding through interactions, artifacts, and chat history.',caption:'Shared-workspace grounding includes interactions and artifacts alongside conversation history.',source:'Supplied Parallax manuscript · Figure 2 · p. 8'},
      {id:'research-workflows',number:3,section:'method',title:'Two workflows, one grounding loop',src:'assets/parallax-research-workflows.webp',width:1796,height:1188,alt:'Parallax Figure 3 shows the shared routing, work, read-back, and grounding workflow, followed by literature synthesis with a browser and PDF reader and network analysis with Gephi.',caption:'Literature synthesis and network analysis connect situated work to traceable, task-relevant evidence.',source:'Supplied Parallax manuscript · Figure 3 · p. 13'}
    ],
    source: 'Source: Parallax: Addressing Grounding Asymmetry in Human–Agent Collaboration Across Conversation and Applications, supplied manuscript, Figure 1 and Sections 3–8. Individual contribution follows the supplied CV; CHI 2027 revise-and-resubmit (R&R) status confirmed by Tony; study findings are team-level results.'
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
    figures: [
      {id:'design-space',number:2,section:'method',title:'Mapping thought to space',src:'assets/enactivecanvas-design-space.webp',width:1786,height:776,alt:'EnactiveCanvas Figure 2 maps ten spatial properties, including scale, boundary, distance, and orientation, to cognitive dimensions such as granularity, problem scope, semantic relatedness, and perspective.',caption:'The paper’s design space connects spatial properties to shifts in design cognition.',source:'Supplied EnactiveCanvas manuscript · Figure 2 · p. 6'},
      {id:'interaction-features',number:3,section:'method',title:'A vocabulary of spatial actions',src:'assets/enactivecanvas-interactions.webp',width:1796,height:1242,alt:'EnactiveCanvas Figure 3 illustrates ten interaction features: intent, viewport context, follow-up questions, directional idea variation, divergence, convergence, merging, reflection, sub-canvases, and layers with ratings and connections.',caption:'Ten interaction features support context control, idea generation, reflection, and organization.',source:'Supplied EnactiveCanvas manuscript · Figure 3 · p. 9'},
      {id:'participant-canvases',number:5,section:'evidence',title:'What participants made',src:'assets/enactivecanvas-participant-canvases.webp',width:1776,height:1017,alt:'EnactiveCanvas Figure 5 presents participant-created canvases. Panel A shows two longitudinal-study examples; panel B shows examples from the lab study, with branched notes and intent nodes.',caption:'Participant-created canvases from the longitudinal study (A) and lab study (B).',source:'Supplied EnactiveCanvas manuscript · Figure 5 · p. 14'}
    ],
    source:'Source: Spatial–Cognitive Mappings for Ill-Defined Design with AI: A Design Space and Its Instantiation in EnactiveCanvas, supplied manuscript, Sections 4–7. Contribution scope and CHI 2027 submission status confirmed by Tony; evaluation findings are team-level results.'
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
    evidence: 'The team tested rescue missions in environments of increasing complexity. The event records showed fewer exchanges between agents in more complex scenarios. In a separate comparison with human teams, coordination and emerging leadership were weaker among agents.',
    questionNext: 'When do patterns in an agent simulation tell us something meaningful about human teams?',
    evaluation: 'Simulation realism and human-team validity need to be evaluated separately from software performance. More realistic-looking behavior alone does not establish that a simulation predicts human collaboration.',
    links: [{label:'UIST paper',url:'https://doi.org/10.1145/3746058.3758994'},{label:'Scaling study and discussion',url:'https://arxiv.org/html/2510.08242v1#S6.SS1'},{label:'SEA workshop paper',url:'https://openreview.net/forum?id=BX1BnepTZO'}],
    image:{src:'assets/virt-lab-overview.webp',width:2066,height:940,alt:'VirT-Lab Figure 1: natural-language scenario initialization, agents and entities in a 2D environment, a simulation manager coordinating decisions and updates, and team and agent performance outputs.'},
    caption: 'Figure 1 from the extended preprint · scenario setup, agent–environment interaction, and simulation outcomes.',
    demoLoop: {src:'assets/virt-lab-teaser.mp4',poster:'assets/virt-lab-teaser-poster.jpg',width:1280,height:720,label:'Silent 32-second excerpt from the VirT-Lab system demo: creating a scenario, configuring the environment and agent personalities, running the 2D simulation, interviewing an agent, and reviewing the data report.',caption:'32-second silent excerpt from the system demo: scenario and agent setup, the running 2D simulation, an agent interview, and the data report.',full:'work/virt-lab/#demo-video',fullLabel:'Watch the full 4-minute demo'},
    demoVideo: {src:'assets/virt-lab-demo.mp4',poster:'assets/virt-lab-video-poster.jpg',width:1920,height:1080,title:'Full VirT-Lab demo'},
    source: 'Individual contribution: supplied CV. System and evaluation scope: UIST paper and extended preprint. Teaser figure: Simulating Teams with LLM Agents: Interactive 2D Environments for Studying Human–AI Dynamics, supplied arXiv:2510.08242v1, Figure 1.'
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
    evidence: 'Table 1 reports the percentage of queries for which the model followed an embedded instruction. Each content type receives equal weight in the average.',
    questionNext: 'How can an agent use retrieved evidence without treating that evidence as authority?',
    evaluation: 'A useful extension would connect pipeline-level defenses with interfaces that help people inspect attribution and understand when a source has influenced an answer. This is a prospective research direction.',
    links: [{label:'Read paper',url:'https://dl.acm.org/doi/abs/10.1145/3774904.3792853'},{label:'Results in Table 1',url:'https://arxiv.org/html/2601.10923v2#S5'}],
    caption: 'Conceptual evaluation pipeline based on the paper; no benchmark results are depicted.',
    source: 'Title, authors, venue, and method: arXiv 2601.10923 and the related ACM DOI.'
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
    evidence: 'I followed 2,400 domains across nine monthly waves. For each snapshot, I compared policy claims with observable choices such as the visibility of rejection and the steps it required.',
    questionNext: 'How can longitudinal audits distinguish a clearer interface from a change that truly improves user agency?',
    evaluation: 'Observable interface alignment provides one form of evidence. Understanding whether people can recognize and exercise their choices also calls for user-centered evaluation. This is a proposed extension of the audit.',
    links: [{label:'Read paper',url:'https://doi.org/10.1145/3772363.3798570'},{label:'arXiv preprint',url:'https://arxiv.org/abs/2512.04316'},{label:'Effect sizes in Section 4.2',url:'https://arxiv.org/html/2512.04316v7#S4.SS2'}],
    caption: 'Conceptual audit workflow based on the paper; not a measured time series.',
    source: 'Title, authorship, venue, and method: arXiv 2512.04316 and the related ACM DOI.'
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


// BibTeX for published records. ACM entries follow the DOI (Crossref) metadata and
// arXiv entries follow arXiv's export. Hidden-in-Plain-Text uses its arXiv record
// because its ACM DOI did not resolve at doi.org on December 1, 2026.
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
  'Hidden-in-Plain-Text': `@misc{guo2026hiddeninplaintext,
  title         = {Hidden-in-Plain-Text: A Benchmark for Social-Web Indirect Prompt Injection in RAG},
  author        = {Guo, Haoze and Wei, Ziqi},
  year          = {2026},
  eprint        = {2601.10923},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CR},
  url           = {https://arxiv.org/abs/2601.10923}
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
