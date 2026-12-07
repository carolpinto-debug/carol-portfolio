# Carol Pinto: portfolio

React + Vite single-page site. Graphite, ivory and lime identity, Space Grotesk, Inter and IBM Plex Mono type, an interactive node sphere in the hero, three featured projects, a filterable gallery, and a case-study page for each project at `/work/<id>`. Real screenshots of the running projects. Semantic HTML, a noscript fallback and JSON-LD for ATS.

## Run
```
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run lint
```

## Deploy
Case studies have real URLs (`/work/docuproof`), so the host must send every path to `index.html`.
- Netlify: `public/_redirects` is already included.
- Vercel: `vercel.json` is already included.
- GitHub Pages: copy `dist/index.html` to `dist/404.html` after building.

## Edit your content
- `src/data/projects.js`: every project. Each one has `summary`, `points`, `stack`, `flow` (the architecture steps), `links`, `status`, `maturity` and categories (`cats`). The block at the bottom (`extra`) holds `problem`, `contribution`, `decisions` and `challenges`. A case-study block only appears when its field is filled in, so add `contribution` and `challenges` for each project when you can state them accurately.
- `src/data/profile.js`: contact links, awards (`tiers`), roles, certificates, skills (each skill lists the projects that used it) and the six principles.
- `src/data/timeline.js`: the dated timeline.
- `public/Carol_Pinto_Resume.pdf`: the resume the Download buttons serve. Replace the file to update it.
- `public/projects/`: real screenshots from the running apps, plus honest redraws for MGNREGA and Visitor Log. SAMPARK, BatterBox and PDS have no interface, so they show concept mockups of what a front end could look like, captioned as such. Captions and alt text are in `src/data/projects.js` (`shots`).
- `src/index.css`: colours and fonts are variables at the top (`--g` graphite, `--iv` ivory, `--lime`, `--vio`, `--cor`).

## Keeping it honest
- Everything on the site is checked against your resume and your repositories. A skill with no project is shown as "listed on my resume".
- Each project carries a plain maturity label (built, simulation, concept and business plan).
- Illustrations are labelled as illustrations, not screenshots.

## Behaviour notes
- Ctrl/Cmd + K opens search. On a case study, arrow keys move between projects and Esc goes back.
- The custom cursor only appears on mouse devices. Reduced-motion settings stop the marquee and the sphere's movement.

## Design: Systems Atlas

Paper (#F1EFE7), ink (#171A1C), signal orange (#E65F3E), cobalt (#4059B8) and stone (#B8B9A6). Space Grotesk for headings, Inter for text, Instrument Serif for emphasis and large numerals, IBM Plex Mono for annotations.

- `src/components/SystemsMap.jsx`: the hero map. Hover, focus or tap a project node to preview it.
- `src/sections/`: Hero, Proof, Featured, Explore, Journey, Recognition, Toolkit, Principles, About, Contact.
- `src/data/atlas.js`: chapter names and accent colours per project.
- Motion is limited to the hero map and the case-study diagrams, and respects reduced motion.

## Immersive layer

- `src/components/Constellation.jsx`: the entry map. Nodes are projects, solid lines are shared technologies (computed from `skillGroups`), dotted lines are the same kind of work.
- `src/demos/`: five small working demos (plan a day, draw a signature, SOS flow, hospital network model, silence score). Each is labelled on the page as a browser demo, not the real project.
- `src/immersive.css`: styles for the entry map, exhibits, rail and pointer glow.
