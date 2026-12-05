// id picks the poster in components/Poster.jsx. accent tints it. flow is the simplified diagram in the case file.
const base = [
  {
    id: "groundzero",
    source: "public",
    flow: [{ t: "Nine-question survey", s: "Energy, crowds, budget, food, access" },{ t: "Matching", s: "Geofencing and tag matching" },{ t: "Ranked day plan", s: "Full-day list beside a live map" },{ t: "Live trip", s: "Arrive, listen, check out, skip or pause" },{ t: "Journal", s: "Photos and a timeline" }],
    name: "GroundZero",
    tagline: "Personalised day-trip planner for Mangaluru.",
    status: "Major project, 7th semester",
    accent: "#5eead4",
    summary:
      "A tourist answers nine questions: energy, crowd tolerance, budget, food and allergies, accessibility and a few more. GroundZero turns the answers into a ranked, full-day list of places, then stays with them through the trip.",
    points: [
      "Combines location, weather, destination and event data to generate personalised recommendations.",
      "The itinerary comes from the survey, geofencing and tag matching, and sits next to a live map.",
      "Live trip mode: arrive, listen to the place story, check out with spend, energy and a rating, or skip, pause and exit.",
      "A journal with photos and a timeline, plus light, dark and automatic themes.",
    ],
    stack: ["Flutter", "Python", "FastAPI", "PostgreSQL", "PostGIS", "Redis"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/GROUND_ZERO" }],
  },
  {
    id: "docuproof",
    source: "public",
    flow: [{ t: "Signature image", s: "Uploaded or enrolled" },{ t: "Axis 1: naturalness", s: "Six handwriting features" },{ t: "Axis 2: artifacts", s: "Five checks: frequency, DCT, wavelet, LAB colour" },{ t: "Verdict with evidence", s: "Score, uncertainty band, heatmap, hotspots" },{ t: "Two PDF certificates", s: "Technical and plain-language" }],
    name: "DocuProof",
    tagline: "Signature forensics using digital image processing.",
    status: "PBL project, 1st place at PBL Day",
    accent: "#ffb84d",
    summary:
      "DocuProof identifies forged, traced, printed and digitally manipulated signatures using digital image processing and explainable scoring. It checks two things: whether the strokes look like natural handwriting, and whether the image shows signs of copying, tracing or digital insertion. Every result comes with its evidence.",
    points: [
      "Axis 1 scores six naturalness features: tremor, pressure rhythm, ink diffusion, entropy rhythm, angular momentum and pen lifts.",
      "Axis 2 runs five artifact checks using frequency, DCT, wavelet and LAB colour analysis.",
      "Heatmaps and numbered hotspots, a 0 to 100 score with an uncertainty band, and two PDF certificates: technical and plain-language.",
      "Reference-signature enrolment, batch ZIP analysis, 16 languages and a feedback loop that recalibrates thresholds.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "OpenCV", "NumPy", "SciPy", "PyWavelets", "ReportLab", "JWT auth"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/docuproof" }],
  },
  {
    id: "silentsos",
    source: "public",
    flow: [{ t: "Tap to alert", s: "Medical or Safety" },{ t: "Location shared", s: "Live updates, cancel anytime" },{ t: "Profile and contacts", s: "What a bystander needs" },{ t: "First-aid steps", s: "Cached, so they open offline" }],
    name: "SilentSOS",
    tagline: "Emergency alert and first-aid guidance app.",
    status: "Full-stack development project",
    accent: "#ff7a66",
    summary:
      "When speaking is hard or impossible, or when time is short, SilentSOS lets a person raise a medical or safety alert, share their location, and hand a bystander the right first-aid steps.",
    points: [
      "Medical and Safety alerts with live location updates, cancel, and a searchable alert history.",
      "A medical profile and emergency contacts, so a bystander has what they need.",
      "First-aid guidance and symptom search that is cached, so it still opens offline.",
      "English, Kannada and Hindi, with keyboard focus and reduced-motion support.",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "Node.js", "Express", "SQLite", "JWT"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/SilentSOS" }],
  },
  {
    id: "sampark",
    source: "none",
    flow: [{ t: "Elder speaks", s: "In their mother tongue" },{ t: "Edge unit", s: "Planned Raspberry Pi unit with voice, accelerometer and radar" },{ t: "Silence Score and fall detection", s: "Spots unusual quiet or a fall" },{ t: "Voice SOS Cascade", s: "Alerts people in order" },{ t: "Family dashboard", s: "Where family sees the alert" }],
    name: "SAMPARK AI",
    tagline: "Mother-tongue voice companion for elderly people who live alone.",
    status: "Ideathon 1st place, Inno-MANTHAN Special Recognition Grant",
    accent: "#a5a8ff",
    summary:
      "A planned voice companion that speaks in the elder's mother tongue, notices when something is off, and alerts family. I was the CFO on this one: the pricing tiers, the break-even model, and the source behind every number in the deck.",
    points: [
      "Silence Score flags unusual quiet. Voice SOS Cascade escalates an alert through people in order.",
      "The planned fall detection uses an accelerometer and radar, with no camera in the room.",
      "Three subscription tiers with a free trial, and a financial model the team could defend line by line.",
    ],
    stack: ["Business model", "Pitch deck", "Raspberry Pi edge unit (planned design)"],
    links: [],
    note: "A business-plan project, so there is no code repository.",
  },
  {
    id: "hospital",
    source: "public",
    flow: [{ t: "Virtual devices", s: "ICU, operating room, ward" },{ t: "Three protocols", s: "HTTP, TCP and ZeroMQ" },{ t: "Fault injection", s: "Congestion, latency, loss, DoS" },{ t: "Priority throttling", s: "Critical traffic moves first" },{ t: "Live dashboard", s: "Latency, jitter, loss, recovery" }],
    name: "Hospital IoT Network Twin",
    tagline: "Digital twin of a hospital device network.",
    status: "PBL project, 2nd place at PBL Day",
    accent: "#6cb8ff",
    summary:
      "Virtual ICU, operating room and ward devices stream telemetry while the simulation injects congestion, latency, packet loss, device failures and denial-of-service attacks. A live dashboard shows what breaks and how it recovers.",
    points: [
      "Devices talk over HTTP, TCP and ZeroMQ so protocol behaviour can be compared.",
      "Priority throttling keeps critical traffic moving when the network is choking.",
      "Latency, jitter, packet loss and recovery events are tracked in real time.",
    ],
    stack: ["Python", "aiohttp", "WebSockets", "ZeroMQ", "React", "Chart.js", "Recharts", "Material UI"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/Hospital_IOT_Network_Twin" }],
  },
  {
    id: "batterbox",
    source: "private",
    flow: [{ t: "Orders", s: "Placed by customers" },{ t: "Delivery slots", s: "Scheduled per order" },{ t: "Payments", s: "Tracked per order" },{ t: "Customer records", s: "Stored in a SQL database" }],
    name: "BatterBox",
    tagline: "Ordering platform for a home bakery.",
    status: "Full-stack project",
    accent: "#ffb84d",
    summary:
      "A full-stack ordering platform for a home bakery. It handles orders, delivery slots, payments and customer records.",
    points: [
      "Orders, delivery slots, payments and customer records in one place.",
      "A Python backend with a SQL database.",
    ],
    stack: ["Python", "SQL"],
    links: [],
    note: "The code is in a private repository.",
  },
  {
    id: "mgnrega",
    source: "public",
    flow: [{ t: "District-wise data", s: "MGNREGA figures in Excel" },{ t: "Power BI report", s: "One consolidated dashboard" },{ t: "Four indicators", s: "Demand, person-days, spend, status" },{ t: "Filters", s: "Compare districts" }],
    name: "District-Wise MGNREGA Dashboard",
    tagline: "Power BI dashboard on district-level rural employment data.",
    status: "Data visualisation project",
    accent: "#86e3a0",
    summary:
      "An interactive dashboard for exploring MGNREGA activity across districts: work demand, person-days generated, expenditure and project status, with filters for comparing districts.",
    points: [
      "Four headline indicators: work demand, person-days, expenditure and project status.",
      "Interactive filters for comparing selected districts.",
    ],
    stack: ["Power BI", "Data analytics"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/District-Wise-MGNREGA-Dashboard" }],
  },
  {
    id: "pds",
    source: "public",
    flow: [{ t: "Raw data", s: "Messy, as received" },{ t: "Cleaning", s: "Fix and fill" },{ t: "Restructuring", s: "Reshape for analysis" },{ t: "Features", s: "Ready for a model" }],
    name: "PDS Feature Craft Workshop",
    tagline: "Data cleaning and feature preparation notebooks.",
    status: "Workshop notebooks",
    accent: "#f59cc0",
    summary:
      "Notebooks that work through data cleaning, transformation, restructuring and feature preparation in Python.",
    points: ["Cleaning, reshaping and feature engineering, step by step in Jupyter.", "Works on a crop production dataset of 70,062 rows and 8 columns: state, district, crop, year, season, area, production and yield."],
    stack: ["Python", "Pandas", "Jupyter"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/PDS_Feature_Craft_Workshop" }],
  },
  {
    id: "visitor",
    source: "public",
    flow: [{ t: "Guided entry", s: "Contact, unit, purpose" },{ t: "Visitor record", s: "Saved to the register" },{ t: "Admin view", s: "Manage the records" }],
    name: "Apartment Visitor Log",
    tagline: "Windows desktop visitor register for an apartment.",
    status: "Desktop application",
    accent: "#a5a8ff",
    summary:
      "A Windows Forms application that records visitors and deliveries: contact details, apartment and unit, and the purpose of the visit, with a separate admin interface to manage the records.",
    points: [
      "Guided multi-form entry with preset purposes: visitor, delivery, maintenance or other.",
      "An admin view for managing the records.",
    ],
    stack: ["C#", ".NET Framework 4.8", "Windows Forms"],
    links: [{ label: "View repository", href: "https://github.com/carolpinto-debug/Apartment-visitor-log" }],
  },
];



// The seven interest categories shown in the gallery filter.
export const interests = [
  { id: "software", label: "Software engineering" },
  { id: "backend", label: "Backend and systems" },
  { id: "data", label: "Data and analytics" },
  { id: "image", label: "AI and image processing" },
  { id: "product", label: "Product and innovation" },
  { id: "awards", label: "Award-winning work" },
];

// maturity says plainly what each project is today.
// problem, decisions and challenges are only filled in where they can be backed by the repo, the resume or Carol's own notes.
const extra = {
  groundzero: {
    cats: ["software", "backend", "product"],
    maturity: "Built, major project",
    problem: "Plan a day in Mangaluru around the traveller's own energy, crowd tolerance, budget and needs, using location, weather, destination and event data.",
  },
  docuproof: {
    cats: ["backend", "image", "awards"],
    maturity: "Built and working",
    problem: "Telling a genuine signature from a forged, traced, printed or digitally manipulated one, and explaining the reasons behind the verdict.",
    decisions: [
      "A TAMPERED verdict needs three independent modules to agree. SUSPICIOUS needs two.",
      "Thresholds adapt to image quality, and low-confidence modules are gated out.",
      "Negative-evidence checks look for signs of authenticity, not only signs of tampering.",
      "Classical digital image processing only. There is no machine learning model in the pipeline.",
    ],
    challenges: [
      "Early versions behaved like an anomaly accumulator, so small oddities added up to false positives on genuine documents. Versions 4 and 5 reworked the engine to weigh evidence instead.",
    ],
  },
  silentsos: {
    cats: ["software", "product"],
    maturity: "Built, development project",
    problem: "People who cannot speak in the moment, because of a stroke, autism, a panic attack or a speech or hearing impairment, still need a way to raise an alert and get the right help.",
  },
  sampark: {
    cats: ["product", "image", "awards"],
    maturity: "Concept and business plan, not a built product",
    problem: "Elderly people who live alone need to stay safe and connected, in their own language, at a price their families can afford.",
    contribution: "CFO of the four-person team: pricing tiers, break-even model, and the source behind every number in the deck.",
  },
  hospital: {
    cats: ["backend", "awards"],
    maturity: "Built, simulation",
    problem: "ICU, operating room and ward devices depend on the hospital network. The twin tests how device communication behaves when that network is congested or a device fails.",
  },
  batterbox: { cats: ["software", "backend"], maturity: "Built, private code" },
  mgnrega: { cats: ["data"], maturity: "Built, dashboard" },
  pds: { cats: ["data"], maturity: "Workshop notebooks" },
  visitor: { cats: ["software"], maturity: "Built, desktop application" },
};

export const projects = base.map((p, i) => ({ ...p, no: String(i + 1).padStart(2, "0"), ...extra[p.id] }));
export const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
export const featured = ["groundzero", "docuproof", "hospital"];

// Real screenshots of the running applications, taken from my own machine.
// Anything shown on sample data says so in its caption.
const shots = {
  docuproof: [{ src: "/projects/docuproof-result.webp", w: 1098, h: 850, alt: "DocuProof findings screen showing a verdict, two scores and an annotated heatmap of a signature image", cap: "Findings screen, running locally. The signature is a line drawing I made for the test, not a real person's signature." }],
  silentsos: [
    { src: "/projects/silentsos-dashboard.webp", w: 1366, h: 820, alt: "SilentSOS dashboard with a large SOS button, blood group and contact count", cap: "Dashboard with the SOS button, running locally with a test account." },
    { src: "/projects/silentsos-landing.webp", w: 1366, h: 820, alt: "SilentSOS landing page: Tap instead of talk, in an emergency", cap: "Landing page." },
    { src: "/projects/silentsos-settings.webp", w: 1366, h: 820, alt: "SilentSOS settings page with medical profile and condition options", cap: "Medical profile settings." },
  ],
  groundzero: [{ src: "/projects/groundzero-screens.webp", w: 1340, h: 688, alt: "Four screens of the GroundZero app: the start screen, then questions about what brings you here, your energy and how you feel about crowds", cap: "Screens from the app's web build, running against the backend on my machine. The question flow is the real one; no trip results are shown." }],
  mgnrega: [{ src: "/projects/mgnrega-dashboard.webp", w: 1400, h: 788, alt: "Dashboard of MGNREGA figures for Karnataka 2025-26 with totals, expenditure by district, works by month and person-days", cap: "A browser redraw of the Power BI report, using the project's own dataset (Karnataka, 2025-26) and the report's layout. Power BI Desktop is not available here, so this is not a Power BI screenshot." }],
  visitor: [{ src: "/projects/visitor-menu.webp", w: 1366, h: 820, alt: "Windows Forms main menu of the Apartment Visitor Log with New, Already Registered, Admin and Exit buttons", cap: "Main menu, redrawn from the form definition in the code (main.Designer.cs). Windows Forms needs Windows, so the app was not run here." }],
  sampark: [{ src: "/projects/sampark-mockup.webp", w: 1366, h: 520, alt: "Concept mockup of a SAMPARK AI family dashboard showing an elder's daily timeline, Silence Score, fall detection and the SOS call order", cap: "Concept mockup of what a family dashboard could look like, drawn from the business plan. SAMPARK AI is a plan, so this is not a screenshot of a built product. Names and times are examples." }],
  batterbox: [{ src: "/projects/batterbox-mockup.webp", w: 1366, h: 640, alt: "Concept mockup of a BatterBox bakery storefront with a text menu, delivery date and slot picker and online payment", cap: "Concept mockup of what the storefront could look like, drawn from the project description. The code is in a private repository, so this is not a screenshot. Products and prices are examples." }],
  pds: [{ src: "/projects/pds-mockup.webp", w: 1366, h: 520, alt: "Concept mockup of a data-cleaning workbench for the crop production dataset with workflow steps, missing value counts and a data table", cap: "Concept mockup of a front end for the project. The project itself is a notebook. Row and column counts, missing values and table rows are real values from the dataset." }],
  hospital: [{ src: "/projects/hospital-dashboard.webp", w: 1366, h: 820, alt: "Hospital IoT digital twin dashboard with ICU, OR and Ward zones and network metrics", cap: "Live dashboard during a 60 second run of the three default simulated devices." }],
};
projects.forEach((p) => {
  p.shots = shots[p.id] || [];
});
