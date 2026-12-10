export const profile = {
  name: "Carol Sweedle Pinto",
  first: "carol",
  last: "pinto",
  email: "pintocarol009@gmail.com",
  linkedin: "https://www.linkedin.com/in/carol-pinto-b13801292/",
  github: "https://github.com/carolpinto-debug",
  college: "St Joseph Engineering College, Mangaluru",
  degree: "Computer Science with Data Science Engineering",
  cgpa: "9.19",
  batch: "2027",
  pu: "St Agnes PU College, 2021 to 2023, 90%",
};

export const principles = [
  { title: "Test under failure conditions", statement: "A system is only as good as its behaviour when things go wrong.", proof: "In the Hospital IoT Network Twin, congestion, latency, packet loss, device failures and DoS attacks are simulated on purpose.", project: "hospital" },
  { title: "Keep key features available offline", statement: "If it matters in an emergency, it can't depend on a connection.", proof: "SilentSOS caches first-aid guidance and symptom search so they open without a connection.", project: "silentsos" },
  { title: "Show the evidence behind a result", statement: "A verdict is easier to trust when the reasons sit next to it.", proof: "DocuProof returns heatmaps, numbered hotspots and per-feature scores with every result.", project: "docuproof" },
  { title: "State the uncertainty", statement: "Say how sure you are, not only what you found.", proof: "DocuProof reports a 0 to 100 score together with an uncertainty band.", project: "docuproof" },
  { title: "Source every number", statement: "A figure that can't be sourced doesn't go into the pitch.", proof: "On SAMPARK AI, each number in the pitch deck was classified by the quality of its source.", project: "sampark" },
  { title: "Keep the user in control", statement: "Automation shouldn't take away the user's final say.", proof: "SilentSOS lets a user cancel an active alert, and GroundZero lets you skip, pause or exit a live trip.", project: "silentsos" },
];

export const roles = [
  { title: "Secretary", org: "IEEE SJEC Branch", when: "2025 to present" },
  { title: "Co-Organizer", org: "TEDxSJEC", when: "2026" },
  { title: "Class Representative (CSDS)", org: "SJEC", when: "2024 to 2025" },
  { title: "Cadet Corporal", org: "NCC Air Wing, SJEC", when: "2024 to 2025" },
];

export const tiers = [
  {
    tier: "First place",
    items: [
      { event: "Ideathon 2026, NOESIS", work: "SAMPARK AI", note: "August 2026. Affordable mother-tongue voice companion to help elderly people living alone stay safe and connected.", project: "sampark" },
      { event: "Project Based Learning Day", work: "DocuProof", note: "April 2026. Document authenticity and visual evidence system using digital image processing.", project: "docuproof" },
    ],
  },
  {
    tier: "Special Recognition Grant Award",
    items: [
      { event: "FKCCI Inno-MANTHAN 2026", work: "SAMPARK AI", note: "September 2026, Vidhana Soudha, Bengaluru. Top 2 in the Private University category.", project: "sampark" },
    ],
  },
  {
    tier: "Second place",
    items: [
      { event: "Project Based Learning Day", work: "Hospital IoT Network Twin", note: "September 2025. Modelled device communication, data flow and network behaviour in a healthcare environment.", project: "hospital" },
    ],
  },
];

export const certificates = [
  { name: "Responsible and Safe AI Systems", by: "NPTEL" },
  { name: "Healthcare Entrepreneurship", by: "NPTEL" },
  { name: "Learn to Program: The Fundamentals", by: "Coursera" },
];

// Skills come from the resume and from checking the project code. A skill with no project is shown as practice.
export const skillGroups = [
  {
    group: "Backend and data",
    skills: [
      { name: "Python", uses: ["groundzero", "docuproof", "hospital", "batterbox", "pds"] },
      { name: "FastAPI", uses: ["groundzero", "docuproof"] },
      { name: "Java", uses: [] },
      { name: "C#", uses: ["visitor"] },
      { name: "Node.js and Express", uses: ["silentsos"] },
      { name: "PostgreSQL and PostGIS", uses: ["groundzero"] },
      { name: "SQLite", uses: ["docuproof", "silentsos"] },
      { name: "SQL", uses: ["batterbox"] },
      { name: "Redis", uses: ["groundzero"] },
      { name: "JWT authentication", uses: ["docuproof", "silentsos"] },
    ],
  },
  {
    group: "Front end",
    skills: [
      { name: "React", uses: ["silentsos", "hospital"] },
      { name: "JavaScript", uses: ["silentsos", "hospital"] },
      { name: "Tailwind CSS", uses: ["silentsos"] },
      { name: "Chart.js and Recharts", uses: ["hospital"] },
      { name: "Flutter", uses: ["groundzero"] },
      { name: "Windows Forms", uses: ["visitor"] },
    ],
  },
  {
    group: "Analysis",
    skills: [
      { name: "OpenCV", uses: ["docuproof"] },
      { name: "NumPy", uses: ["docuproof"] },
      { name: "SciPy", uses: ["docuproof"] },
      { name: "Scikit-learn", uses: [] },
      { name: "Matplotlib and Seaborn", uses: [] },
      { name: "Pandas", uses: ["pds"] },
      { name: "Jupyter", uses: ["pds"] },
      { name: "Power BI", uses: ["mgnrega"] },
      { name: "Excel and Google Sheets", uses: ["mgnrega"] },
    ],
  },
  {
    group: "Systems and tools",
    skills: [
      { name: "WebSockets", uses: ["hospital"] },
      { name: "ZeroMQ, TCP and HTTP", uses: ["hospital"] },
      { name: "asyncio and aiohttp", uses: ["hospital"] },
      { name: "Claude API", uses: ["docuproof"] },
      { name: "ReportLab (PDF)", uses: ["docuproof"] },
      { name: "Docker", uses: [] },
      { name: "Google Colab", uses: [] },
      { name: "Git and GitHub", uses: ["docuproof", "silentsos", "hospital", "mgnrega", "pds", "visitor"] },
    ],
  },
];
