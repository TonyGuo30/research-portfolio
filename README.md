# Tony (Haoze) Guo — Research Portfolio

An English, research-focused portfolio for HCI, HAI, AI agents, multi-agent systems, and NLP applications. It complements the existing academic website with six project narratives, source links, explicit contributions, and prospective research questions.

## Run locally

Requires Node.js 20.11 or later. No dependencies or installation step.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Keep the terminal running while viewing.

```sh
npm run check
```

## Edit

- `dist/content.js`: project narratives, metadata, publication records, and BibTeX. Project `number` sets the featured order: Parallax, VirT-Lab, EnactiveCanvas, From Prediction to Execution, Hidden-in-Plain-Text, ConsentDiff.
- `scripts/page-shell.html`: site metadata, header, and introduction.
- `scripts/templates.mjs`: homepage sections and case-study pages. `scripts/case-visuals.mjs` holds figures, charts, demo loops, and full demos.
- `scripts/case-briefs.mjs`: concise contribution summaries, evidence highlights, and visible research qualifications. Keep these consistent with `dist/content.js`.
- `scripts/build.mjs`: generates the complete homepage and six case-study HTML pages, including canonical links, link-preview metadata, and the homepage JSON-LD profile.
- `dist/app.js`: optional menu interactions and compatibility with old hash links.
- `dist/archive.js`: switches between the four projects in the homepage folio.
- `scripts/folio.mjs`: static markup for the homepage folio.
- `dist/interactions.js`: figure viewer, reading progress and chapter highlighting, copy-email, and copy-BibTeX behavior.
- `dist/work-navigation.js`: returns readers to the folio panel or gallery card they came from.
- `dist/teaser.js`: the silent demo loops (Parallax, VirT-Lab, EnactiveCanvas). They play only while visible, never autoplay with reduced motion, and always have a visible pause button.
- `dist/index.html` and `dist/work/*/index.html`: generated output; edit the templates and run `npm run build`.
- `dist/styles.css`: responsive screen layout. Text sizes follow one scale (11 · 13 · 16 · 19 · 23 · 28 · 36 · 48px plus three responsive headline tiers, `--display-1` to `--display-3`); text colours meet WCAG AA (4.5:1) on the page backgrounds. Case-study blocks share one column set by `--gutter`.
- `dist/assets/Tony_Guo_Resume.pdf`: the supplied CV, unchanged.
- `dist/assets/*.webp`: manuscript figures at full resolution (WebP, quality 90).
- `dist/assets/parallax-teaser.mp4`: a 30-second silent excerpt of `parallax-demo.mp4` (Grounding Loop at 2.5×, then a PDF highlight and the agent's reply at 3×).
- `dist/assets/enactivecanvas-demo.mp4`: the full EnactiveCanvas system demo (1080p, with audio, letterbox removed); `enactivecanvas-teaser.mp4` is its 28-second silent excerpt, with interface footage at 3–4× and feature title cards at 1.25–2×.
- `dist/assets/virt-lab-demo.mp4`: the full VirT-Lab system demo (1080p, with audio); `virt-lab-teaser.mp4` is its 32-second silent excerpt of the workflow at 4–5×.
- `dist/assets/og/*.jpg`: 1200 × 630 link-preview images made from each project's figure.

The deliverable is the website. The CV download remains available. Local working notes, preview screenshots, and historical portfolio PDF exports are excluded from this repository.

The new manuscript figures are extracted directly from the supplied PDFs and displayed uncropped with full-resolution links. The source manuscripts themselves are not copied into the website. Their titles appear in the writing section with links to their case studies.

## Deployment

Live site: https://TonyGuo30.github.io/research-portfolio/

Repository: https://github.com/TonyGuo30/research-portfolio

Push changes to `main` to publish automatically. The GitHub Actions workflow in `.github/workflows/pages.yml` builds the pages, checks JavaScript and complete project content, and deploys only `dist/` to GitHub Pages. Deployment progress appears in the repository’s Actions tab. GitHub Pages uses GitHub Actions as its publishing source.

`dist/` is a complete static site. All asset paths are relative so a repository subpath works. The dependency-free build runs in Node.js. No API keys, backend, analytics, or third-party scripts are required. All research content, project links, chapter anchors, and publication disclosures work without JavaScript; the figure viewer and demo loop controls are optional enhancements.

Use `npm run dev` or a static host to enable the optional ES-module interactions. Static project content remains readable even if those scripts cannot load.

## Content review

The portfolio is grounded in the supplied CV, papers, website, and repositories. Parallax, VirT-Lab, From Prediction to Execution, and EnactiveCanvas use original paper figures. Hidden-in-Plain-Text and ConsentDiff use labeled conceptual diagrams. Research questions are prospective directions, distinct from reported findings.

## Interaction design

Paper figures open in an accessible dialog with zoom, fit-to-view, original-image links, and Escape dismissal. Case studies have individual static URLs and native chapter anchors; older `#work/` links redirect to their corresponding pages. Publication rows expand to show bibliographic details and BibTeX. Motion respects the device’s reduced-motion setting.

Each case study follows one order: contribution and finding, demo loop (where available), Figure 1, evidence with its caveat, method (collapsed), next question, full demo, and one Paper & sources block with links, the source note, and BibTeX. Each gallery card is a single link to its case study.

The homepage opens with a three-part research agenda linked to its projects. The folio previews the four lead projects; Parallax, VirT-Lab, and EnactiveCanvas show their silent demo loops, and From Prediction to Execution shows its original figure. The gallery features the top three projects in large cards and lists the other three in a compact row; every card carries its agenda theme.
