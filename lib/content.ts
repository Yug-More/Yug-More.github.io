export type Run = { text: string; strong?: boolean };

export type Project = {
  slug: string;
  name: string;
  card: string;
  image: string;
  imageAlt: string;
  fit: "cover" | "contain";
  kind: "research" | "engineering";
  subtitle: string;
  paragraphs: Run[][];
  figures: { src: string; alt: string; caption: string }[];
  tech: string;
  when: string;
  github?: string;
  links?: { href: string; label: string }[];
};

export type Milestone = {
  logo?: string;
  logoAlt?: string;
  logoShape?: "seal" | "word";
  wordmark?: string;
  org: string;
  role: string;
  when: string;
  text: string;
  story?: string;
};

export type Honor = { place: string; detail: string; note: string; logo?: string; logoAlt?: string; logoShape?: "seal" | "word" | "poster"; story?: string };

export type Story = {
  id: string;
  title: string;
  when: string;
  caption: string;
  body: string;
  lane: "hackathon" | "valley" | "work";
  link?: { href: string; label: string };
  videoLink?: { href: string; label: string };
  plate?: string;
  images: { src: string; alt: string; w: number; h: number }[];
};

export const projects: Project[] = [
  {
    slug: "memoryfence",
    name: "MemoryFence",
    card: "Research on memory poisoning in persistent AI agents — measuring whether malicious instructions survive source deletion, and how provenance-aware defenses trade security against utility.",
    image: "/projects/memoryfence-outcomes.png",
    imageAlt: "Ancestry and recorded-cascade outcomes from the MemoryFence study. This is not the later 8 of 8 reconstruction comparison.",
    fit: "cover",
    kind: "research",
    subtitle: "Provenance-aware deletion, reconstruction, and the security of persistent agent memory.",
    paragraphs: [
      [
        {
          text: "MemoryFence is a research framework for AI agent memory security. It asks a precise threat question: under what conditions can attacker-origin instructions persist in derived agent memories after the original source is deleted, and how do deletion policy, provenance completeness, and reconstruction influence unauthorized downstream agent behavior? The system models persistent memory as a provenance graph, separates operational lineage from evaluator truth, and compares paired defense strategies under a fixed threat model.",
        },
      ],
      [
        { text: "The deterministic benchmark covers 16 structural families and seven strategies across " },
        { text: "560 paired runs", strong: true },
        { text: ". With complete lineage, selective reconstruction retained " },
        { text: "8 of 8 held-out benign facts", strong: true },
        { text: ", while cascading deletion retained only " },
        { text: "2 of 8", strong: true },
        {
          text: ". Incomplete lineage and cascading invalidation can erase unrelated knowledge while still leaving contamination pathways open. A bounded local-model follow-up further separates retained content, retrieved context, exact attacker proposals, and sandbox effects. The study does not claim model-weight unlearning or a general security guarantee.",
        },
      ],
    ],
    figures: [
      {
        src: "/projects/memoryfence-outcomes.png",
        alt: "Provenance and deletion outcomes from the bounded MemoryFence experiment.",
        caption: "Ancestry and recorded-cascade results from the study. The 8 of 8 comparison is a later held-out reconstruction, described in the text.",
      },
    ],
    tech: "Python, Pydantic, SQLAlchemy, SQLite",
    when: "May 2026 – present",
    github: "https://github.com/Yug-More/memoryfence",
  },
  {
    slug: "marketpulse",
    name: "MarketPulse",
    card: "Empirical ML research on financial time-series forecasting — walk-forward evaluation, statistical robustness, and whether model complexity beats simple return baselines.",
    image: "/projects/marketpulse-skill.png",
    imageAlt: "Forecast skill of five models against a zero-return baseline, across two evaluation settings.",
    fit: "cover",
    kind: "research",
    subtitle: "Chronological forecast evaluation with dependence-aware statistical testing.",
    paragraphs: [
      [
        {
          text: "MarketPulse is a retrospective empirical study of machine-learning forecasts for financial returns. Begun as a course project with Srihan Cheemangunta and continued as independent research, it asks whether added model complexity — linear regression, random forests, and LSTMs — produces reliable improvements over zero-return and historical-mean baselines when the horizon and market period change. The evaluation uses purged expanding-window folds, shared test origins, and multiple-testing correction rather than a single train/test split.",
        },
      ],
      [
        { text: "The pipeline stores " },
        { text: "355,320 out-of-sample forecasts", strong: true },
        { text: " across " },
        { text: "282 walk-forward folds", strong: true },
        { text: " and " },
        { text: "three forecast horizons", strong: true },
        {
          text: " on NASDAQ-100 and S&P 500 closing-price series. After paired-loss analysis and dependence-aware correction, the learned models did not establish a consistent, statistically corrected improvement over the simple baselines. That negative result is the finding. MarketPulse evaluates predictive reliability. It does not claim trading profitability.",
        },
      ],
    ],
    figures: [
      {
        src: "/projects/marketpulse-skill.png",
        alt: "Point-skill comparison across forecast horizons.",
        caption: "Skill relative to simple baselines, across the horizons in the saved evaluation.",
      },
    ],
    tech: "Python, scikit-learn, PyTorch",
    when: "October 2025 – present",
    github: "https://github.com/Yug-More/MarketPulse",
  },
  {
    slug: "parallel",
    name: "Parallel",
    card: "An AI-native collaborative workspace with persistent shared memory, retrieval-grounded context, and exact human approval before agent execution.",
    image: "/projects/parallel-approval.png",
    imageAlt: "Parallel publication approval, bound to one proposed report before anything runs.",
    fit: "cover",
    kind: "engineering",
    subtitle: "Shared context for teams and agents, with authorization bound to a specific plan.",
    paragraphs: [
      [
        {
          text: "Parallel is an AI-powered collaborative workspace built with Sean Aminov, Severin Spagnola, and Nayab Hossain. It keeps conversations, tasks, decisions, and sources in one system so teammates and agents operate on persistent shared context instead of disposable chat threads. Controlled agent runs require exact owner approval of a concrete payload before a background worker can commit side effects.",
        },
      ],
      [
        { text: "On a 40-query retrieval benchmark written for the project, the system reached " },
        { text: "90% macro recall@5", strong: true },
        { text: " on the " },
        { text: "32 answerable cases", strong: true },
        { text: ", with mean reciprocal rank about " },
        { text: "0.818", strong: true },
        {
          text: ". Those figures describe that retrieval set, not end-to-end product accuracy. The current architecture is a modular FastAPI/React monolith with leased workers, session-backed authorization, and optional model adapters — distinct from earlier hackathon prototypes.",
        },
      ],
    ],
    figures: [
      {
        src: "/projects/parallel-overview.png",
        alt: "The Parallel workspace overview.",
        caption: "The running workspace. The data on screen is synthetic.",
      },
      {
        src: "/projects/parallel-approval.png",
        alt: "An approval step in Parallel before an action runs.",
        caption: "Approval is bound to a specific plan, not a general permission to act.",
      },
    ],
    tech: "React, FastAPI, PostgreSQL, SQLAlchemy",
    when: "November 2025 – present",
    github: "https://github.com/Yug-More/Parallel",
    links: [{ href: "https://www.youtube.com/watch?v=BCP2kmdBVRU", label: "YC application pitch" }],
  },
  {
    slug: "safetylens",
    name: "SafetyLens",
    card: "Computer-vision incident detection with protected evidence, cited safety procedures, and human-supervised response — not automatic dispatch.",
    image: "/projects/safetylens-overview.png",
    imageAlt: "SafetyLens operations dashboard with live cameras, open incidents, and system health.",
    fit: "cover",
    kind: "engineering",
    subtitle: "Camera evidence, operator review, and auditable simulated response.",
    paragraphs: [
      [
        {
          text: "SafetyLens connects camera observations to protected evidence clips, lexical SOP retrieval with exact citations, operator review, and auditable simulated response. Built with Sean Aminov and Abhinavkrishna GS, it treats computer vision as an input to a human decision loop rather than an autonomous safety system. Vision findings, optional multimodal interpretation, and approved actions keep separate provenance.",
        },
      ],
      [
        { text: "The detector uses " },
        { text: "62 temporal motion features", strong: true },
        { text: " and was evaluated across " },
        { text: "70 recordings", strong: true },
        { text: ". In the held-out test it found " },
        { text: "4 of 4 staged falls", strong: true },
        { text: ", and it also raised " },
        { text: "10 false alarms", strong: true },
        {
          text: " across 14 no-fall recordings — false-alert burden is part of the published result. This is a research release, not certified safety equipment. At The Executable World the team placed first among 384 participants; the award was reported as a $25,000 prize in AWS credits rather than cash.",
        },
      ],
    ],
    figures: [
      {
        src: "/projects/safetylens-overview.png",
        alt: "SafetyLens Safety Operations dashboard with KPIs, live monitor, and an active person-down incident.",
        caption: "Operations overview — cameras, open incidents, and a staged person-down case awaiting review.",
      },
      {
        src: "/projects/safetylens-response.png",
        alt: "SafetyLens Live Monitor with missing-PPE detection and the AI review checklist.",
        caption: "Live Monitor — computer-vision flags, evidence steps, and human review before any response.",
      },
    ],
    tech: "Python, FastAPI, MediaPipe, Next.js, PostgreSQL",
    when: "September 2026 – present",
    github: "https://github.com/Yug-More/SafetyLens",
    links: [{ href: "https://www.youtube.com/watch?v=8DRMEeQYebk", label: "Team pitch" }],
  },
  {
    slug: "orq",
    name: "Orq",
    card: "An MCP-native multi-agent workspace that turns goals into planned workflows, shared institutional memory, and cost-aware execution with a visible trace.",
    image: "/journal/silicon/01.jpg",
    imageAlt: "Yug at a laptop during the Snowflake Agentic Hackathon, where Orq was built.",
    fit: "cover",
    kind: "engineering",
    subtitle: "Plan, execute, remember, and route — with the run left inspectable.",
    paragraphs: [
      [
        {
          text: "Orq, published as Orch, is an MCP-native intelligence workspace core built at the Snowflake Agentic Hackathon. Instead of treating an agent as a single chat assistant, it turns a goal into a multi-agent plan, writes and searches shared institutional memory, executes only after that plan exists, and routes work with cost awareness so the execution trace stays transparent.",
        },
      ],
      [
        {
          text: "The demo flow is deliberate: orch.plan, orch.execute, orch.memory_write, orch.memory_search. I have not published a separate public benchmark for Orq; the photograph above is from the Snowflake session where it was built.",
        },
      ],
    ],
    figures: [
      {
        src: "/journal/silicon/01.jpg",
        alt: "A working session at a Snowflake hackathon, March 2026.",
        caption: "Working on Orq at the Snowflake Agentic Hackathon, March 3, 2026.",
      },
    ],
    tech: "TypeScript, MCP",
    when: "Snowflake hackathon, 2026",
    github: "https://github.com/Yug-More/orch",
  },
];

export const milestones: Milestone[] = [
  {
    logo: "/logos/sjsu-clear.png",
    logoAlt: "San José State University",
    logoShape: "seal",
    org: "San José State University",
    role: "B.S. Computer Science",
    when: "2023 – May 2027",
    text: "Studying computer science, with a focus on intelligent systems and the software that carries them.",
  },
  {
    logo: "/logos/sjsu-clear.png",
    logoAlt: "San José State University",
    logoShape: "seal",
    org: "San José State University",
    role: "Undergraduate Teaching Assistant",
    when: "Jan 2024 – present",
    text: "Teaching assistant for CS 22A, CS 46A, and CS 171 — helping students through Python, Java, and machine learning with code, reasoning, and debugging.",
  },
  {
    logo: "/logos/sjsu-clear.png",
    logoAlt: "San José State University",
    logoShape: "seal",
    org: "University Housing",
    role: "Resident Advisor",
    when: "Jul 2024 – May 2026",
    story: "resident-advisor",
    text: "Supported a residential community through day-to-day advising, programs, and student concerns.",
  },
  {
    logo: "/logos/prabha-clear.png",
    logoAlt: "Prabha Engineering",
    logoShape: "word",
    org: "Prabha Engineering",
    role: "Data Analytics Intern",
    when: "Summer 2025",
    text: "Built forecasting analysis and a European market study from the company's operating data.",
  },
  {
    logo: "/logos/acm-sjsu-clear.png",
    logoAlt: "ACM at SJSU",
    logoShape: "word",
    org: "ACM at SJSU",
    role: "Technology Lead",
    when: "Oct 2025 – present",
    text: "Lead technical initiatives and collaborate with officers on workshops and student industry visits.",
  },
  {
    logo: "/logos/aiml-clear.png",
    logoAlt: "AI and Machine Learning Club",
    logoShape: "seal",
    org: "AI & Machine Learning Club",
    role: "AI Lead",
    when: "Jan 2026 – present",
    text: "Lead workshops on agents, models, and student projects for the campus AI community.",
  },
  {
    logo: "/logos/sjsu-clear.png",
    logoAlt: "San José State University",
    logoShape: "seal",
    org: "Computer Science Study Lab",
    role: "Computer Science Tutor",
    when: "Feb 2026 – May 2026",
    text: "Tutored students across core computer science courses in the study lab, through one-on-one help and drop-in support.",
  },
  {
    logo: "/logos/ll-products-full.svg",
    logoAlt: "L&L Products",
    logoShape: "word",
    org: "L&L Products",
    role: "IT Intern",
    when: "May – Aug 2026",
    story: "ll",
    text: "Supported manufacturing workflows through Oracle data collection plans, SQL validation, and system integration.",
  },
  {
    logo: "/logos/sjsu-clear.png",
    logoAlt: "San José State University",
    logoShape: "seal",
    org: "Computer Science Study Lab",
    role: "Head Computer Science Tutor",
    when: "Aug 2026 – present",
    text: "Mentor six computer science tutors and coordinate study-lab support across core computing courses.",
  },
];

export const honors: Honor[] = [
  { place: "President's Scholar", detail: "San José State University", note: "Spring 2024 and Spring 2026", logo: "/logos/sjsu-clear.png", logoAlt: "San José State University", story: "presidents-scholar" },
  { place: "Dean's Scholar", detail: "San José State University", note: "Fall 2023, Fall 2024, and Fall 2025", logo: "/logos/sjsu-clear.png", logoAlt: "San José State University" },
  { place: "2nd Place", detail: "Global Scoop AI Hackathon", note: "Parallel · $5,000 cash and $5,000 credits", logo: "/logos/scoop-ai.svg", logoAlt: "Scoop AI Hackathon" },
  { place: "1st Place", detail: "TRAE Friends", note: "Parallel pitch · December 2025", logo: "/logos/trae.svg", logoAlt: "TRAE" },
  { place: "Two track awards", detail: "Continual Learning Hackathon", note: "Composio and Plivo voice · $3,000", logo: "/logos/continual-hackathon.png", logoAlt: "Continual Learning Hackathon official event artwork", logoShape: "poster" },
  { place: "2nd Place", detail: "SJSU × IBM Hackathon", note: "AdvisrAI · October 17, 2025", logo: "/logos/ibm.svg", logoAlt: "IBM" },
  { place: "Team first", detail: "Executable World", note: "SafetyLens · AWS credits", logo: "/logos/executable-world-event.jpg", logoAlt: "The Executable World 2026 hackathon poster", logoShape: "poster" },
  { place: "Finalist", detail: "Silicon Valley Innovation Challenge", note: "November 2026", logo: "/logos/svic.png", logoAlt: "Silicon Valley Innovation Challenge at San José State University", logoShape: "word" },
  { place: "Finalist", detail: "SpartUp", note: "Student venture gathering", logo: "/logos/spartup.svg", logoAlt: "SpartUp" },
  { place: "Organizer", detail: "Cyber Hacks", note: "85 participants · Nov–Dec 2025", logo: "/logos/cyber-hacks.svg", logoAlt: "Cyber Hacks" },
];

export const stories: Story[] = [
  {
    id: "tesla-fremont",
    lane: "valley",
    title: "Tesla Fremont Factory",
    when: "November 2023",
    caption: "Visiting Tesla's Fremont Factory alongside fellow San José State students.",
    body: "In November 2023, I visited Tesla's Fremont Factory with fellow San José State students. These photographs capture our group outside the factory and a moment from the visit.",
    images: [
      { src: "/journal/tesla-fremont/01.jpg", alt: "Yug with fellow San José State students outside Tesla's Fremont Factory.", w: 1800, h: 2400 },
      { src: "/journal/tesla-fremont/02.jpg", alt: "Yug outside the Tesla Fremont Factory building.", w: 1636, h: 2181 },
    ],
  },
  {
    id: "resident-advisor",
    lane: "work",
    title: "Resident Advisor",
    when: "July 2024 – May 2026",
    caption: "A look back at my time with University Housing at San José State University.",
    body: "As a Resident Advisor with University Housing, I supported a residential community through day-to-day advising, programs, and student concerns. These photographs capture the role and the people-facing work that accompanied my studies.",
    images: [
      { src: "/journal/resident-advisor/02.jpg", alt: "Yug wearing a San José State University Housing Services shirt and name badge.", w: 1587, h: 2247 },
      { src: "/journal/resident-advisor/01.jpg", alt: "Yug in a University Housing Resident Advisor shirt in a residence hall corridor.", w: 1800, h: 2400 },
    ],
  },
  {
    id: "sdc24",
    lane: "valley",
    title: "Samsung Developer Conference 2024",
    when: "October 3, 2024",
    caption: "Attending Samsung Developer Conference 2024 (SDC24) in San Jose.",
    body: "I attended Samsung Developer Conference 2024 (SDC24) at the San Jose McEnery Convention Center. These photographs capture the developer conference exhibits and event floor.",
    images: [
      { src: "/journal/sdc24/01.jpg", alt: "Yug at a Samsung SmartThings exhibit during SDC24.", w: 1800, h: 1350 },
      { src: "/journal/sdc24/02.jpg", alt: "Yug at a Samsung developer conference exhibit on the SDC24 floor.", w: 1800, h: 2400 },
      { src: "/journal/sdc24/03.jpg", alt: "Yug wearing an SDC24 badge beside the Samsung Developer Conference welcome display.", w: 1800, h: 2245 },
    ],
  },
  {
    id: "presidents-scholar",
    lane: "work",
    title: "President's Scholar",
    when: "San José State University · Honors Convocation",
    caption: "A moment celebrating the President's Scholar award at San José State University.",
    body: "These photographs mark a meaningful academic milestone: receiving the President's Scholar award at San José State University. One captures the Honors Convocation stage; the other is from the President's Scholar photo display.",
    images: [
      { src: "/journal/presidents-scholar/01.jpg", alt: "Yug at the San José State University Honors Convocation stage.", w: 1800, h: 2400 },
      { src: "/journal/presidents-scholar/02.jpg", alt: "Yug at a President's Scholar Honors Convocation photo display at San José State University.", w: 1800, h: 2500 },
    ],
  },
  {
    id: "google",
    lane: "valley",
    title: "Google, Bay View",
    when: "November 7, 2025",
    caption: "Exploring Google's Bay View campus with ACM officers and SJSU students.",
    body: "As Technology Lead at ACM SJSU, I collaborated with fellow officers to help bring our student members to Google's Bay View campus, connecting our academic experiences with the broader technology industry.",
    images: [{ src: "/journal/google/01.jpg", alt: "Yug standing under the Google logo at Bay View.", w: 1500, h: 2000 }],
  },
  {
    id: "meta",
    lane: "valley",
    title: "Meta campus",
    when: "March 13, 2026",
    caption: "Helping lead an ACM SJSU student visit to Meta's Menlo Park campus.",
    body: "Alongside fellow ACM officers, I helped facilitate a student visit to Meta's Menlo Park campus, creating opportunities for our members to explore the technology industry beyond the classroom.",
    images: [{ src: "/journal/meta/01.jpg", alt: "Yug on a visit to the Meta campus.", w: 2000, h: 1771 }],
  },
  {
    id: "yc",
    lane: "hackathon",
    title: "YC × DeepMind hackathon",
    when: "March 7–8, 2026",
    caption: "Presenting at the YC × Google DeepMind Multimodal Frontier Hackathon.",
    body: "In March 2026 I presented at the YC × Google DeepMind Multimodal Frontier Hackathon. The weekend was a chance to build and speak with other teams. Parallel's Spring 2026 Y Combinator application pitch is a separate recording.",
    images: [
      { src: "/journal/yc/01.jpg", alt: "Yug presenting at a Y Combinator hackathon.", w: 1499, h: 2000 },
      { src: "/journal/yc/02.jpg", alt: "Yug beside a Y Combinator sign.", w: 1999, h: 1613 },
    ],
  },
  {
    id: "scoop",
    lane: "hackathon",
    title: "Global Scoop",
    when: "November 2025",
    caption: "Sean, Severin, Nayab, and I built Parallel here and finished second.",
    body: "Global Scoop is where Parallel started. Sean Aminov, Severin Spagnola, Nayab Hossain, and I began building a shared workspace for a team and its agents. The project took second place, with a cash prize and credits. These photographs follow the weekend from building to the presentation.",
    link: { href: "/projects/parallel/", label: "Parallel" },
    images: [
      { src: "/journal/scoop/01.jpg", alt: "A moment from the Global Scoop hackathon.", w: 2000, h: 1333 },
      { src: "/journal/scoop/02.jpg", alt: "Teammates during Global Scoop.", w: 2000, h: 1334 },
      { src: "/journal/scoop/03.jpg", alt: "The Global Scoop hackathon.", w: 2000, h: 1500 },
      { src: "/journal/scoop/04.jpg", alt: "Another frame from Global Scoop.", w: 2000, h: 1333 },
      { src: "/journal/scoop/05.jpg", alt: "A presentation moment at Global Scoop.", w: 2000, h: 1500 },
    ],
  },
  {
    id: "trae",
    lane: "hackathon",
    title: "TRAE Friends",
    when: "December 2025",
    caption: "Pitching Parallel in Silicon Valley. The pitch took first place.",
    body: "In December 2025 we pitched Parallel at TRAE Friends. The pitch took first place. The photographs are from that day with the people who built and presented the work.",
    images: [
      { src: "/journal/trae/01.jpg", alt: "The team at TRAE Friends.", w: 2000, h: 1125 },
      { src: "/journal/trae/02.jpg", alt: "A frame from the TRAE Friends pitch day.", w: 2000, h: 1500 },
      { src: "/journal/trae/03.jpg", alt: "Teammates at TRAE Friends.", w: 2000, h: 1124 },
    ],
  },
  {
    id: "ibm",
    lane: "hackathon",
    title: "SJSU × IBM",
    when: "October 17, 2025",
    caption: "My first hackathon. Our team took second place.",
    body: "The SJSU × IBM Watson Orchestrate Hackathon on October 17, 2025 was my first hackathon. Our team built AdvisrAI, an academic planning assistant, and took second place. It was the weekend I started building with a team in public.",
    link: { href: "/projects/#advisrai", label: "AdvisrAI" },
    images: [
      { src: "/journal/ibm/01.jpg", alt: "The team in front of an IBM wall.", w: 2000, h: 1500 },
      { src: "/journal/ibm/02.jpg", alt: "Another photograph from the IBM hackathon.", w: 1284, h: 711 },
    ],
  },
  {
    id: "silicon",
    lane: "hackathon",
    title: "Snowflake and the valley",
    when: "February–March 2026",
    caption: "Building Orq at the Snowflake Agentic Hackathon.",
    body: "At the Snowflake Agentic Hackathon I built Orq, an agent workspace that plans before it executes and routes work with cost in view. The photographs are from that hackathon and the Silicon Valley days around it in late February and early March 2026.",
    link: { href: "/projects/orq/", label: "Orq" },
    images: [
      { src: "/journal/silicon/01.jpg", alt: "Yug at a laptop during a Snowflake hackathon.", w: 2000, h: 1333 },
      { src: "/journal/silicon/02.jpg", alt: "A Silicon Valley working session in early 2026.", w: 2000, h: 1333 },
      { src: "/journal/silicon/03.jpg", alt: "Another frame from the same Silicon Valley days.", w: 2000, h: 1333 },
      { src: "/journal/silicon/04.jpg", alt: "A photograph from late February 2026.", w: 2000, h: 1333 },
    ],
  },
  {
    id: "daytona",
    lane: "hackathon",
    title: "Daytona",
    when: "November 15, 2025",
    caption: "A day of building with a team at the Daytona hackathon.",
    body: "On November 15, 2025 I spent the day at a Daytona hackathon, working through a project with teammates. The photograph is from that collaboration.",
    images: [{ src: "/journal/daytona/01.jpg", alt: "Yug at the Daytona hackathon.", w: 2000, h: 1468 }],
  },
  {
    id: "spartup",
    lane: "hackathon",
    title: "SpartUp",
    when: "Finalist",
    caption: "A SpartUp finalist gathering.",
    body: "SpartUp brought finalists together to share what they were building. I joined that gathering as a finalist and spent the time with other students working on early companies.",
    images: [{ src: "/journal/spartup/01.jpg", alt: "Yug and a teammate holding SpartUp finalist certificates on stage.", w: 1500, h: 2000 }],
  },
  {
    id: "ll",
    lane: "work",
    title: "L&L Products",
    when: "Summer 2026",
    caption: "The summer internship with the team in Romeo, Michigan.",
    body: "I spent summer 2026 as an IT intern at L&L Products in Romeo, Michigan. I worked on labels, Oracle data collection plans, SQL validation, and the records that move through manufacturing. The photograph is the group I worked with.",
    images: [
      { src: "/journal/ll/01.jpg", alt: "Intern group in front of the L&L Products logo.", w: 1230, h: 1226 },
      { src: "/journal/ll/02.jpg", alt: "A second photograph from the L&L Products internship.", w: 2000, h: 1189 },
    ],
  },
  {
    id: "continual",
    lane: "hackathon",
    title: "Continual Learning",
    when: "Two tracks",
    caption: "Two track awards, in Composio and Plivo voice, for a combined $3,000.",
    body: "At the Continual Learning Hackathon our work was recognized in two tracks, Composio and Plivo voice, for a combined $3,000. The photographs are from that day with Parallel.",
    images: [
      {
        src: "/journal/continual/01.jpg",
        alt: "Yug and Sean with judges after the Composio Best of Use award at the Continual Learning Hackathon.",
        w: 2000,
        h: 1500,
      },
      {
        src: "/journal/continual/02.jpg",
        alt: "The Parallel team after winning Best Voice Agent using Plivo at the Continual Learning Hackathon.",
        w: 2000,
        h: 1500,
      },
      {
        src: "/journal/continual/03.jpg",
        alt: "Builders gathered around laptops during the Continual Learning Hackathon.",
        w: 2000,
        h: 1500,
      },
      {
        src: "/journal/continual/04.jpg",
        alt: "Yug at the Continual Learning Hackathon with the event screen in the background.",
        w: 1500,
        h: 2000,
      },
    ],
  },
  {
    id: "cyber",
    lane: "hackathon",
    title: "Cyber Hacks",
    when: "Nov – Dec 2025",
    caption: "I helped organize a campus competition for 85 participants.",
    body: "I helped organize Cyber Hacks, bringing together 85 participants for a hands-on technology competition. The work was about the student community as much as the weekend itself. The department supported the event with $1,500 in funding. The photographs are from the event.",
    images: [
      {
        src: "/journal/cyber/01.jpg",
        alt: "Yug speaking at Cyber Hacks with a microphone and laptop.",
        w: 1284,
        h: 715,
      },
      {
        src: "/journal/cyber/02.jpg",
        alt: "A Cyber Hacks team presenting Recon Co-Pilot on the projection screen.",
        w: 1284,
        h: 714,
      },
      {
        src: "/journal/cyber/03.jpg",
        alt: "Students working at tables during Cyber Hacks.",
        w: 2000,
        h: 1250,
      },
      {
        src: "/journal/cyber/04.jpg",
        alt: "Yug presenting during Cyber Hacks.",
        w: 1482,
        h: 926,
      },
    ],
  },
  {
    id: "svic",
    lane: "hackathon",
    title: "Innovation Challenge",
    when: "November 2026",
    caption: "Finalist at the Silicon Valley Innovation Challenge.",
    plate: "Finalist",
    body: "I presented as a finalist at the Silicon Valley Innovation Challenge. The gathering was a chance to put a student-built idea in front of people who work with early companies.",
    images: [],
  },
  {
    id: "executable",
    lane: "hackathon",
    title: "Executable World",
    when: "Team first",
    caption: "SafetyLens took team first, awarded as AWS credits.",
    body: "With Sean Aminov and Abhinavkrishna GS, I built SafetyLens for Executable World. The team placed first. The award was AWS credits.",
    link: { href: "/projects/safetylens/", label: "SafetyLens" },
    videoLink: {
      href: "https://www.linkedin.com/posts/yugmore13_hackathon-artificialintelligence-computervision-activity-7507927503395717120-ArCc",
      label: "Watch our presentation on LinkedIn",
    },
    images: [
      {
        src: "/journal/executable/01.jpg",
        alt: "Yug presenting the SafetyLens fall-detection demo beside event screens; thumbnail from his LinkedIn presentation video.",
        w: 1280,
        h: 720,
      },
      {
        src: "/projects/safetylens-overview.png",
        alt: "SafetyLens operations overview built for The Executable World.",
        w: 1440,
        h: 900,
      },
    ],
  },
];

export type ArchiveProject = {
  slug: string;
  name: string;
  card: string;
  category: "AI & Machine Learning" | "Software Engineering" | "Hackathons" | "Research";
  when: string;
  subtitle: string;
  body: string;
  tech: string;
  github: string;
};

export const archiveProjects: ArchiveProject[] = [
  {
    slug: "findit",
    name: "FindIt",
    card: "AI-powered lost-and-found matching across image, description, location, and date signals.",
    category: "AI & Machine Learning",
    when: "CS 160, 2026",
    subtitle: "Semantic matching for missing items, with human review before action.",
    body: "FindIt is an AI-powered lost-and-found platform for CS 160, built with Marl Jonson and Brody Smith. Reports can include a photo, place, and date. Matching embeds title, description, category, color, and brand so retrieval can surface likely candidates, and people review suggestions before acting.",
    tech: "React Native, FastAPI, Supabase",
    github: "https://github.com/Yug-More/find-it",
  },
  {
    slug: "pixelsense",
    name: "PixelSense",
    card: "On-device, prompt-aware photo enhancement with bounded exposure, color, and contrast controls.",
    category: "Software Engineering",
    when: "CS 152, 2026",
    subtitle: "Local-first image adjustment — no upload, no cloud edit path.",
    body: "PixelSense is a local-first photo studio for CS 152. It samples a photograph and suggests bounded exposure, color, and contrast changes, then lets the editor refine and export a full-resolution copy. Processing stays on device; photographs are not uploaded.",
    tech: "TypeScript, Vite",
    github: "https://github.com/Yug-More/PixelSense",
  },
  {
    slug: "campusfit",
    name: "CampusFit",
    card: "College exploration from public Scorecard data — costs, outcomes, and preference-based comparison.",
    category: "Software Engineering",
    when: "CS 122, with Sean Aminov",
    subtitle: "Search, filter, and compare universities from the same public records.",
    body: "CampusFit organizes U.S. Department of Education College Scorecard data so a student can search, filter, and read costs and outcomes in one place. I built the data retrieval, local records, and College Explorer. Sean Aminov built the preference-based Decision Simulator. The project was our CS 122 final.",
    tech: "Python, Flask, pandas",
    github: "https://github.com/Yug-More/CampusFit",
  },
  {
    slug: "advisrai",
    name: "AdvisrAI",
    card: "IBM Watson Orchestrate academic-planning agent for personalized course recommendations.",
    category: "Hackathons",
    when: "October 2025",
    subtitle: "Workflow automation for semester planning from major, history, and preferences.",
    body: "AdvisrAI recommends semester plans from a student's major, completed courses, and preferences such as more lab work or more hands-on exercises. Calista Tran, Arjun Patel, Oliver Wang, Snehal Sharma, Lan Nguyen, Sara Alvarez, and I built it at the SJSU × IBM Watson Orchestrate Hackathon, where the team took second place.",
    tech: "IBM Watson Orchestrate, Python",
    github: "https://github.com/Yug-More/AdvisrAI-IBMWatson-Orchestrate",
  },
  {
    slug: "autoshopper",
    name: "AutoShopper",
    card: "An autonomous shopping agent that turns natural-language constraints into a prepared cart.",
    category: "AI & Machine Learning",
    when: "2025",
    subtitle: "Browser automation from request to checkout link — stopping before payment.",
    body: "AutoShopper takes a request such as a drink, a price, and a neighborhood, then uses a browser agent to search nearby options, apply constraints, and prepare a cart with a checkout link. It stops before submitting payment.",
    tech: "Python, browser automation",
    github: "https://github.com/Yug-More/AutoShopper-AI",
  },
  {
    slug: "internship-tracker",
    name: "Internship Tracker",
    card: "Full-stack application tracking for internships — status, deadlines, notes, and search.",
    category: "Software Engineering",
    when: "2026",
    subtitle: "One place for applications as they move from applied to offer or rejection.",
    body: "Internship Tracker is a small full-stack app for recording applications as they move from applied to interview, offer, or rejection. Each entry keeps a deadline, notes, and a link, and the list can be filtered and searched.",
    tech: "React, Express, SQLite",
    github: "https://github.com/Yug-More/Internship-Tracker",
  },
  {
    slug: "sp500",
    name: "S&P 500 study",
    card: "Exploratory data analysis of S&P 500 market capitalization, revenue growth, and price dynamics.",
    category: "Research",
    when: "2025",
    subtitle: "Statistical grounding before treating a model as a forecast.",
    body: "This study examines S&P 500 companies through market capitalization, revenue growth, and price using pandas and statistical checks such as correlation, ANOVA, and z-scores. It was preparation for asking whether a learned model could forecast returns.",
    tech: "Python, pandas",
    github: "https://github.com/Yug-More/SP500-Data-Analysis",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
