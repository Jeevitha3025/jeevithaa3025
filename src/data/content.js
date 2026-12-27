// Everything the book says lives in this file. Edit here; the design follows.

// ── PHOTOS ────────────────────────────────────────────────────────────────
// Drop an image into  public/photos/  and put its path here, e.g. '/photos/ncc.jpg'.
// While a value is null the book shows a "paste photo here" frame instead.
export const photos = {
  profile: '/photos/profile.jpg', // Chapter 1 portrait
  campus: null, //     Chapter 1, the classrooms page (BMSIT / college life)
  moxo: null, //       Chapter 3, Moxo page
  victory: null, //    Chapter 4, a hackathon win
  ncc: null, //        Chapter 5, NCC in uniform
  stage: null, //      Chapter 5, hosting on stage
  maahyu: null, //     Project screenshots (inside each project's insert)
  smartRcm: null,
  documinc: null,
  prabha: null,
  krishiverse: null,
  rag: null,
}

export const author = {
  name: 'Jeevitha A',
  tagline: 'The Art of Figuring Things Out',
  subtitle: 'A Story of Technology, People & Everything in Between.',
}

const drive = (id) => `https://drive.google.com/file/d/${id}/view`
const gh = (repo) => `https://github.com/Jeevitha3025/${repo}`

export const chapters = [
  { id: 'front', no: '', title: 'The Frontispiece', sub: 'Contents' },
  { id: 'about', no: '01', title: 'The Girl Behind the Pages', sub: 'About me' },
  { id: 'projects', no: '02', title: 'Ideas That Took Shape', sub: 'Projects and products' },
  { id: 'experience', no: '03', title: 'Adventures Along the Way', sub: 'Professional experience' },
  { id: 'victories', no: '04', title: 'Little Victories, Big Lessons', sub: 'Achievements and recognition' },
  { id: 'people', no: '05', title: 'The Art of Bringing People Together', sub: 'Leadership and activities' },
  { id: 'tools', no: '06', title: 'Tools of the Trade', sub: 'Skills and competencies' },
  { id: 'next', no: '07', title: 'The Next Chapter', sub: 'Career aspirations' },
  { id: 'contact', no: '✦', title: 'Leave a Note for the Author', sub: 'Contact and connect' },
]

export const about = {
  opening: [
    'My name is Jeevitha, and I like figuring things out: how a system hangs together, why a deployment broke at midnight, what a person actually needs before a single line of code is written.',
    'I am studying Computer Science & Business Systems at BMS Institute of Technology and Management in Bengaluru, class of 2027. The name of the degree suits me. I have never wanted to choose between the technology and the people it is for.',
    'Most of what I know, I learnt by building it end to end: LLM and agentic AI systems, full-stack products, and the whole unglamorous road from system design to deployment and debugging.',
  ],
  marginNote: 'still figuring things out — happily.',
  education: [
    { when: '2023 – 2027', what: 'B.E. Computer Science & Business Systems', where: 'BMSIT & Management, Bengaluru · VTU', score: 'CGPA 9.28 / 10' },
    { when: '2021 – 2023', what: 'PUC Science, Karnataka State Board', where: 'Vidya Mandir PU College, Bengaluru', score: '96.16%' },
    { when: 'Class X', what: 'CBSE', where: 'Sri Sri Ravishankar Vidya Mandir, Bengaluru', score: '94.6%' },
  ],
  margins: [
    ['In uniform', 'NCC Senior Under Officer, commanding 50+ cadets and coordinating large-scale events.'],
    ['On stage', 'Host of college technical and cultural events, for audiences of 500+.'],
    ['Against the clock', 'Four-time national hackathon winner, in fields of 100+ teams.'],
    ['At the desk', 'A hands-on builder across agentic AI, full-stack and the complete SDLC.'],
    ['Looking ahead', 'Open to SWE, AI/ML, product and founder’s-office roles.'],
  ],
}

export const projects = [
  {
    id: 'maahyu',
    name: 'Maahyu / MaaMind',
    kind: 'AI maternal wellness platform',
    short: 'A WhatsApp-first, voice-first companion for rural and low-literacy mothers in India, with a warm “grandmother wisdom” tone.',
    problem: 'Mothers who may not read easily still deserve someone to notice when they are not alright.',
    roleTitle: 'My part · Founder & AI Lead',
    role: 'I built the AI and wellness intelligence layer: the MaaMind conversational health agent (TF-IDF RAG + Gemini), an offline knowledge base in three languages, escalation triggers and Firestore logging, while collaborating with teammates on UI, database and dashboard work.',
    stack: ['React', 'TypeScript', 'Node.js / Express', 'Firebase', 'Gemini API'],
    features: [
      'ASHA-worker dashboard and PHQ-9-based risk scoring',
      'Clinical screening agent: 4-tier distress classification, 25+ risk-pattern rules',
      'Severity levels (supportive / monitor / urgent / emergency) with automated referral routing; Kannada support',
      'MaaWrapped: a Spotify-style mood recap with a Gemini-written reflection',
      '~80% fewer Gemini calls via client-side caching; responses under 3 seconds through batching and streaming',
      'Role-based access for 4 user roles; full SDLC from system design and Firebase schema to REST API (Railway), frontend (Vercel) and documentation',
      'Concept note submitted to the Rajiv Gandhi Entrepreneurship Programme (RGEP), targeting Bengaluru',
    ],
    live: 'https://maahyu.onrender.com',
    github: gh('maahyu'),
    photo: 'maahyu',
  },
  {
    id: 'smartRcm',
    name: 'Smart RCM',
    kind: 'Healthcare claims analytics & REST API',
    short: 'Predicting which healthcare claims will be denied, and explaining why, before money is lost.',
    problem: 'Claim denials quietly drain the revenue cycle, and a bare prediction helps nobody act.',
    roleTitle: 'What we built · academic major project',
    role: 'A team project with Likhitha K M, Manisha T H and Saanvi S Bhandiwad, supervised by Prof. Harshitha B K, with an academic report and an IEEE-format survey paper in LaTeX.',
    stack: ['Python', 'Django REST', 'PostgreSQL', 'XGBoost', 'SHAP', 'React', 'Render'],
    features: [
      'Normalised schema across 6 tables with composite indexes and FK constraints: 40% lower retrieval latency on 1,000+ records',
      '5 versioned API endpoints, JWT auth, 3-tier RBAC, unit tests and Postman-verified contracts',
      'XGBoost claim-denial model; SHAP surfaces the top 3 causes of each prediction',
      'Real-time React dashboard with automated risk flagging',
    ],
    live: 'https://smart-rcm.onrender.com',
    github: gh('SmartRCM'),
    photo: 'smartRcm',
  },
  {
    id: 'documinc',
    name: 'DocumInc',
    kind: 'Enterprise RAG platform · solo-built',
    short: 'My solo flagship: a knowledge platform that retrieves, checks its evidence and answers with citations.',
    problem: 'Company knowledge is buried in documents, and a confident wrong answer is worse than none.',
    roleTitle: 'My part · everything, solo',
    role: 'Built during a 48-hour hackathon, then developed further for Round 2 of the OneInbox AI Internship Hackathon. I worked through the full monorepo scaffold and deployment troubleshooting: Docker on Windows, Upstash Redis and a dedicated Firebase free-tier project.',
    stack: ['LangGraph', 'Gemini 2.5', 'Qdrant', 'BullMQ / Redis', 'Firebase Auth', 'Render'],
    features: ['9-node LangGraph agentic pipeline', 'Multi-file upload', 'Google OAuth and hardcoded admin access', 'Deployed on Render'],
    live: null,
    github: gh('DocumInc'),
    photo: 'documinc',
  },
  {
    id: 'prabha',
    name: 'PRABHA',
    kind: 'AI entrepreneurship platform for rural women',
    short: 'A voice-first, multilingual guide through government schemes, business roadmaps and mentorship.',
    problem: 'Schemes meant for rural women are hard to find, understand and follow through.',
    roleTitle: 'What I built',
    role: 'A RAG-based government-scheme assistant (Gemini), personalised business roadmaps and an application tracker.',
    stack: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Gemini API'],
    features: [
      'Firestore model with role-based security rules',
      'Real-time mentor verification and booking; skill-based matching',
      'Google Calendar (OAuth 2.0) scheduling with automatic Meet links',
      'Server-side Firebase token verification for email notifications',
    ],
    live: 'https://prabha-w0rl.onrender.com',
    github: gh('PrabhaForWomen'),
    photo: 'prabha',
  },
  {
    id: 'krishiverse',
    name: 'KrishiVerse',
    kind: 'Gamified AgriTech platform',
    short: 'Crop-care quests, badges and leaderboards that turn good farming practice into a game worth playing.',
    problem: 'Learning tools for farmers must be engaging and usable without much reading.',
    roleTitle: 'What I built',
    role: 'A gamified learning platform where the Gemini Vision API verifies quest completion from farmers’ own crop photos.',
    stack: ['React', 'Vite', 'Node.js', 'Firestore', 'Gemini Vision', 'Render'],
    features: [
      'Quests, leaderboards, badges and real-time progress',
      'Firestore real-time sync for quest state and rankings',
      'Secured API keys via .env after spotting a hardcoded-key vulnerability',
      'Mobile-first, icon-driven design for low-literacy users',
    ],
    live: 'https://krishiverse-ronz.onrender.com',
    github: gh('KrishiVerse'),
    photo: 'krishiverse',
  },
  {
    id: 'rag',
    name: 'RAG Chatbot',
    kind: 'Document retrieval system · mini-project',
    short: 'A TF-IDF retrieval pipeline written from scratch, feeding Gemini the right context.',
    problem: 'Language models guess; grounding them in documents reduces hallucination.',
    roleTitle: 'What I built',
    role: 'Document chunking, hash-map vector indexing, cosine-similarity ranking and top-5 context injection into the Gemini API.',
    stack: ['Node.js', 'Express', 'Gemini API', 'TF-IDF', 'React', 'Vite', 'Render'],
    features: [
      'Side-by-side comparison of gemini-2.0-flash and gemini-1.5-pro with response timing',
      '3-endpoint REST API and a real-time streaming chat UI',
      'Resolved 3 critical production failures by root-cause analysis, reaching 100% uptime',
      'Formal IEEE-format report',
    ],
    live: 'https://rag-chatbot-1-au6t.onrender.com',
    github: gh('rag-chatbot'),
    photo: 'rag',
  },
]

export const sketches = [
  { name: 'Face Recognition', text: 'PCA eigenfaces and a neural network written from scratch (Python, NumPy, SciPy, OpenCV); ~90–96% test accuracy.' },
  { name: 'Basic Bank Application', text: 'Core Java OOP with a custom exception hierarchy, file persistence and a REST API.', link: gh('BasicBankApplication') },
  { name: 'Restaurant Order Management', text: 'DBMS lab: Flask and MySQL with stored procedures over a normalised schema.' },
  { name: 'Food Ordering, twice', text: 'One canteen system in two architectures, MySQL and MongoDB.', link: gh('food-ordering-sql'), link2: gh('food-ordering-mongo') },
]

export const experience = {
  moxo: {
    role: 'Forward Deployed Engineer Intern',
    org: 'Moxo, Bengaluru',
    when: 'Sep 2026 – Present',
    points: [
      'Contributing end to end to product features on Moxo’s business process orchestration platform, turning enterprise requirements into production-ready solutions.',
      'Spotted UX improvements in canvas navigation, connector routing and variable selection, and worked with engineering to ship them.',
      'Built and shipped PDF form submission controls, fixed-font PDF rendering and file attachments in shared notes.',
      'Join enterprise implementations and technical demos, supporting custom workflow automation and AI agent integrations.',
      'Work across product, engineering and FDE teams on planning, technical reviews and use-case analysis.',
    ],
  },
  earlier: [
    {
      role: 'Project Management Intern',
      org: 'ECLearnix EdTech, Bengaluru',
      when: '2024',
      points: [
        'Scrum team member across 3 cross-functional teams; wrote 5+ PRDs that went straight into sprint backlogs.',
        'Kept JIRA boards and velocity across 8+ two-week sprints; documented workflows, API contracts and integration guides.',
        'Facilitated planning, code reviews and retrospectives; updated stakeholders and joined roadmap talks with senior PM leads.',
      ],
    },
    {
      role: 'Digital Marketing Intern',
      org: 'ECLearnix EdTech, Bengaluru',
      when: '2024',
      points: [
        'In 30 days: Instagram 34 → 174 and LinkedIn 9 → 59 followers, through a multi-format, data-driven campaign.',
        'Analysed 3 engagement gaps and presented 6 UI/UX recommendations to leadership.',
      ],
    },
  ],
}

export const victories = {
  wins: [
    { name: 'Technovate for India', year: '2024', url: drive('1SHTtiz6JM8Zijdgz6SN-whMmXWecwwYP') },
    { name: 'Primus', year: '2024', url: drive('1QLSbGUikxJP3Q9tMCGl6IC_OZWsGi4io') },
    { name: 'BNMIT Hackathon', year: '2025', url: drive('1ro1tWe_CxnFyMgvirCaGqQ74tGCkR8ug') },
    { name: 'Tech for Business', year: '2025', url: drive('1cG7P-9_RnY1RwuiIdlQWoi9EMoR5yUqT') },
  ],
  placed: [
    { name: 'Runner-Up, Cypher 2.0', year: '2024', url: drive('1CQP7efFAqMTJwv0UxJSZeYfgMoee-BFg') },
    { name: '2nd Runner-Up, Ekathon', year: '2026', url: drive('1TCMgEV4Z4QS3kJ302xuJ5-MFTgRETBMe') },
    { name: 'Finalist, IEEE RMC Ideathon', year: '2025', url: null },
  ],
  certs: [
    { name: 'Google Cloud Engineer', url: drive('1jLjUffRINI8T9GyKYSl9TExX6JqDVgoj') },
    { name: 'Cloud Computing (NPTEL)', url: drive('1GDdag2PfUTLORiulb7L2dneLkPiUc1ZH') },
    { name: 'Generative AI', url: drive('1IGdVKjXOhFuQYAnbaCPPsqCn9O5we4Lo') },
    { name: 'AI for Management (NPTEL)', url: drive('1nVEjfL2m319Qng132gshkps008nE4M2V') },
    { name: 'Foundations of Cloud IoT Edge ML', url: drive('16iFX9Enmodq8huNC5ow0ByNnu4djOU2B') },
  ],
  papers: [
    { name: 'Project Management internship certificate', url: drive('1w-cNnnVD0MLqdoGvlkG2_i3_6CFZ7hsm') },
    { name: 'Digital Marketing internship certificate', url: drive('1Af0wikWDs133joA6DzbM38I2MiwRrFg7') },
    { name: 'NCC certificates', url: 'https://drive.google.com/drive/folders/165xZOX0l4mDf0-MHxrEtin5LCw8D-o6q' },
  ],
}

export const leadership = {
  ncc: {
    title: 'Senior Under Officer, NCC',
    text: 'As CSUO I command more than fifty cadets and coordinate large-scale NCC events. It is where I learnt that a plan is only as good as the people who understand it.',
  },
  stage: {
    title: 'A microphone and 500 faces',
    text: 'I host and organise college technical and cultural events for audiences of over five hundred, keeping the evening moving whatever the schedule decides to do.',
  },
  sprint: {
    title: 'Around the sprint table',
    text: 'At ECLearnix I facilitated sprints and kept stakeholders in the loop across cross-functional teams of engineers, designers and PMs.',
  },
}

export const skills = [
  { label: 'Languages & OOP', items: ['Python', 'JavaScript / TypeScript (ES6+)', 'Java', 'C', 'SQL', 'HTML5', 'CSS3'], note: 'Encapsulation, inheritance, polymorphism, design patterns' },
  { label: 'Agentic AI & LLMs', items: ['Gemini API (2.0-flash, 1.5-pro)', 'Claude API', 'RAG pipelines', 'Custom TF-IDF', 'Prompt engineering', 'SHAP', 'XGBoost'], note: 'AI agents shipped in 3+ production systems' },
  { label: 'Backend & APIs', items: ['Node.js', 'Express', 'Django REST', 'Flask', 'REST design', 'JWT', 'RBAC'], note: 'Versioned endpoints, service-layer architecture' },
  { label: 'Frontend & Full-Stack', items: ['React 18', 'TypeScript', 'Vite'], note: 'Component design, real-time UI, client-side caching' },
  { label: 'Databases & Cloud', items: ['PostgreSQL', 'Firestore', 'MongoDB', 'MySQL', 'Render', 'Vercel', 'Railway', 'Firebase Hosting', 'Google Cloud (certified)'], note: 'Schema design, indexing, transactions' },
  { label: 'ML & Data', items: ['scikit-learn', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'TF-IDF'], note: 'ML pipelines, explainability, dashboards' },
  { label: 'Tools & Practices', items: ['Git / GitHub', 'Postman', 'JIRA', 'Agile / Scrum', 'CI/CD basics', 'Unit testing', 'Google Calendar API'], note: 'Systematic debugging and root-cause analysis' },
  { label: 'Communication', items: ['Technical documentation', 'Architecture write-ups', 'PRD authoring', 'Public speaking (500+)', 'Sprint facilitation'] },
]

export const nextChapter = {
  paragraphs: [
    'This part is still being written.',
    'I am looking for internship roles in software engineering, AI/ML, product, or a founder’s office — places where I can own a problem from system design through deployment and debugging.',
    'Agentic AI and LLM systems fascinate me, and so does full-stack product building. Most of all I want to ship technology that reaches real and often underserved people: mothers, farmers, rural entrepreneurs.',
    'Give me the ambiguous, zero-to-one problem. I like the ones without a map.',
  ],
  wishes: ['SWE', 'AI / ML', 'Product', 'Founder’s office'],
}

export const contact = {
  invitation: 'Every good story begins with a conversation. Let’s start one.',
  links: [
    { icon: 'mail', label: 'Email', text: 'jeevithaa345@gmail.com', url: 'mailto:jeevithaa345@gmail.com' },
    { icon: 'school', label: 'College email', text: 'jeevitha@bmsit.in', url: 'mailto:jeevitha@bmsit.in' },
    { icon: 'phone', label: 'Phone', text: '+91-84317 31332', url: 'tel:+918431731332' },
    { icon: 'linkedin', label: 'LinkedIn', text: 'linkedin.com/in/jeevitha-a-11a1222b4', url: 'https://www.linkedin.com/in/jeevitha-a-11a1222b4' },
    { icon: 'github', label: 'GitHub', text: 'github.com/Jeevitha3025', url: 'https://github.com/Jeevitha3025' },
    { icon: 'globe', label: 'Portfolio', text: 'jeevithaa3025.onrender.com', url: 'https://jeevithaa3025.onrender.com' },
  ],
}
