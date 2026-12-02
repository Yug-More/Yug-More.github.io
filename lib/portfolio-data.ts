export type ExternalLink = {
  label: string;
  url: string;
  kind?: "github" | "devpost" | "video" | "slides" | "article" | "event" | "linkedin" | "external";
};

export type MediaAsset = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "16/10" | "4/3" | "3/2" | "16/9" | "3/4" | "auto";
  fit?: "cover" | "contain";
  objectPosition?: string;
  eventId?: string;
};

export type VideoEmbed = {
  id: string;
  title: string;
  subtitle: string;
  provider: "youtube" | "drive";
  embedUrl: string;
  watchUrl: string;
  thumbnail: string;
  alt: string;
  note?: string;
};

export type TimelineMilestone = {
  id: string;
  date: string;
  sortOrder: number;
  title: string;
  organization: string;
  orgCode: string;
  category: "Education" | "Teaching" | "Engineering" | "Research" | "Hackathon" | "Leadership";
  shortSummary: string;
  details: string[];
  technologies?: string[];
  projectSlug?: string;
  eventId?: string;
  link?: { label: string; href: string };
};

export type HackathonEvent = {
  id: string;
  name: string;
  date: string;
  location: string;
  projectSlug?: string;
  projectName: string;
  awardSummary: string;
  awardTier: "winner" | "finalist" | "track" | "build";
  shortDescription: string;
  whatWeBuilt: string;
  myContributions: string;
  cover: MediaAsset;
  gallery: MediaAsset[];
  videos?: VideoEmbed[];
  links: ExternalLink[];
  verificationNote?: string;
};

export type Award = {
  id: string;
  eventId: string;
  title: string;
  placement: string;
  prize?: string;
  projectName: string;
  date: string;
  sourceUrl: string;
};

export type ProfessionalExperience = {
  id: string;
  company: string;
  orgCode: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
  workflowSteps?: { step: string; detail: string }[];
  stack: string[];
  photo?: MediaAsset;
};

export type TeachingRole = {
  id: string;
  role: string;
  courseOrProgram: string;
  dates: string;
  summary: string;
  focus: string[];
};

export type LeadershipExperience = {
  id: string;
  role: string;
  organization: string;
  dates: string;
  summary: string;
  highlights: string[];
};

export type BeyondItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  details: string[];
  photo?: MediaAsset;
  containCover?: boolean;
  links?: ExternalLink[];
};

export type SecondaryProject = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  status: string;
  repoUrl: string;
  revision?: string;
  cover: MediaAsset;
  gallery: MediaAsset[];
  problem: string;
  implementation: string[];
  myContributions: string;
  results: string[];
  limitations: string[];
  recognition?: string;
  stack: string[];
  videos?: VideoEmbed[];
  links: ExternalLink[];
};

export const profile = {
  name: "Yug More",
  fullName: "Yug Amol More",
  headline: "Hi, I'm Yug.",
  subheadline:
    "Building intelligent systems with human oversight, researching agent memory security, and teaching computer science at San José State University.",
  portrait: {
    id: "yug-portrait",
    src: "/images/profile/yug-portrait.webp",
    alt: "Portrait of Yug Amol More",
    caption: "San José, California",
    aspect: "4/3" as const,
    fit: "cover" as const,
    objectPosition: "center 16%",
  },
  paragraphs: [
    "I'm a Computer Science student at San José State University focused on intelligent systems, applied machine learning, and reliable software engineering. Much of my recent work explores how autonomous AI tools can retain useful project context while keeping boundaries, provenance, and human approval explicit.",
    "Beyond building full-stack products like Parallel and SafetyLens, I investigate agent memory security through MemoryFence and empirical forecasting evaluation through MarketPulse. On campus, I serve as Head Computer Science Tutor and an Undergraduate Teaching Assistant for Python, Java, and Machine Learning.",
    "Outside coursework and research, I interned in enterprise manufacturing IT at L&L Products and data analytics at Prabha Engineering, lead technical workshops for SJSU's AI/ML and ACM clubs, and compete with teams across Bay Area hackathons.",
  ],
  honors: "President's Scholar · Dean's Scholar · Green Star Award",
  studyAreas: [
    "Artificial Intelligence & Machine Learning",
    "Software Engineering & Systems",
    "Algorithms & Data Structures",
    "Computer Architecture",
    "Databases & Full-Stack Systems",
  ],
};

export const teachingDemoVideo: VideoEmbed = {
  id: "teaching-python-multiplication",
  title: "Build a Multiplication Game in Python",
  subtitle: "Live Python instruction · CS 22A / SJSU Study Lab",
  provider: "drive",
  embedUrl: "https://drive.google.com/file/d/1bIrfxvQa2X30kIQEyGr7SzCPwgR8HVzy/preview",
  watchUrl: "https://drive.google.com/file/d/1bIrfxvQa2X30kIQEyGr7SzCPwgR8HVzy/view",
  thumbnail: "/images/teaching/python-multiplication-demo.webp",
  alt: "Yug More guiding students through building a multiplication game in Python",
  note: "Public teaching demonstration recording showing step-by-step problem breakdown and interactive Python coding.",
};

export const teachingData = {
  eyebrow: "Teaching & Mentorship",
  title: "Teaching Computer Science",
  intro:
    "Since January 2024, I have supported computer science students across introductory Python, object-oriented Java, and upper-division Machine Learning. In August 2026, I was promoted to Head Computer Science Tutor at SJSU's Computer Science Study Lab, where I mentor six tutors and coordinate lab support.",
  philosophy:
    "My focus in every session is helping students diagnose why code fails—separating syntax bugs from design gaps, tracing state step by step, and evaluating whether an ML experiment actually supports its conclusion.",
  courseProgression: [
    { period: "Jan 2024 – Present", course: "CS 22A · Python", theme: "Syntax to independent debugging" },
    { period: "Fall 2025", course: "CS 46A · Java", theme: "Objects to software design" },
    { period: "Spring 2026", course: "CS 171 · Machine Learning", theme: "Models to fair evaluation" },
    { period: "Aug 2026 – Present", course: "Head CS Tutor · CSSL", theme: "Mentoring six tutors & lab ops" },
  ],
  roles: [
    {
      id: "head-tutor",
      role: "Head Computer Science Tutor",
      courseOrProgram: "SJSU Computer Science Study Lab (CSSL)",
      dates: "August 2026 – Present",
      summary:
        "Promoted after one semester as a CS tutor. Mentor six peer tutors, coordinate tutoring lab operations, and support students across data structures, algorithms, OOP, and ML.",
      focus: [
        "Coaching students through non-obvious logic and runtime bugs without giving away answers.",
        "Explaining asymptotic complexity and trade-offs intuitively before formulas.",
        "Helping tutors build consistent, encouraging debugging habits.",
      ],
    },
    {
      id: "ta-cs22a",
      role: "Undergraduate Teaching Assistant · CS 22A",
      courseOrProgram: "Python Programming (6 semesters)",
      dates: "January 2024 – Present",
      summary:
        "Supported introductory Python across six semesters—guiding debugging, file handling, data analysis, and project design alongside grading and lab sessions.",
      focus: [
        "Hands-on Python walkthroughs and live problem-solving exercises.",
        "Mentored over 800 students cumulatively across six terms.",
      ],
    },
    {
      id: "ta-cs46a",
      role: "Undergraduate Teaching Assistant · CS 46A",
      courseOrProgram: "Introduction to Programming (Java)",
      dates: "August 2025 – December 2025",
      summary:
        "Assisted roughly 80 students with classes, inheritance, polymorphism, core data structures, and object-oriented design.",
      focus: [
        "Distinguishing class-design issues from syntax mistakes.",
        "Code reviews and unit-testing mindset for foundational Java.",
      ],
    },
    {
      id: "ta-cs171",
      role: "Undergraduate Teaching Assistant · CS 171",
      courseOrProgram: "Introduction to Machine Learning",
      dates: "Spring 2026",
      summary:
        "Supported roughly 80 students studying regression, decision trees, ensembles, SVMs, neural networks, clustering, and rigorous model evaluation.",
      focus: [
        "Preventing data leakage and checking assumptions against simple baselines.",
        "Interpreting error metrics critically across classification and regression.",
      ],
    },
  ] satisfies TeachingRole[],
};

export const milestones: TimelineMilestone[] = [
  {
    id: "ms-sjsu-start",
    date: "Fall 2023",
    sortOrder: 1,
    title: "Started Computer Science at SJSU",
    organization: "San José State University",
    orgCode: "SJSU",
    category: "Education",
    shortSummary: "Began B.S. in Computer Science in Silicon Valley.",
    details: [
      "Started undergraduate studies in Computer Science at San José State University (expected May 2027).",
      "Built foundations in programming, discrete structures, systems, and software engineering.",
    ],
    link: { label: "About section", href: "/#about" },
  },
  {
    id: "ms-ta-python",
    date: "Jan 2024",
    sortOrder: 2,
    title: "Undergraduate Teaching Assistant",
    organization: "SJSU CS Department",
    orgCode: "TA",
    category: "Teaching",
    shortSummary: "Started teaching Python fundamentals (CS 22A).",
    details: [
      "Selected as an Undergraduate Teaching Assistant for CS 22A (Python Programming), continuing for six semesters.",
      "Supported lab exercises, debugging clinics, and student projects.",
    ],
    link: { label: "Teaching showcase", href: "/#teaching" },
  },
  {
    id: "ms-scholars-2024",
    date: "Spring 2024",
    sortOrder: 3,
    title: "President's & Dean's Scholar",
    organization: "San José State University",
    orgCode: "HON",
    category: "Education",
    shortSummary: "Academic honors alongside Resident Advisor role.",
    details: [
      "Recognized as a President's Scholar and Dean's Scholar at San José State University, and later received the Green Star Award.",
      "Appointed Resident Advisor in July 2024 (serving through May 2026), supporting a residential community of over 1,000 students.",
    ],
  },
  {
    id: "ms-prabha",
    date: "Jun 2025",
    sortOrder: 4,
    title: "Data Analytics Intern",
    organization: "Prabha Engineering",
    orgCode: "PE",
    category: "Engineering",
    shortSummary: "Built Python/Pandas pipelines and BI dashboards in Pune.",
    details: [
      "Automated recurring monthly financial data cleaning and aggregation in Python and Pandas (June–August 2025).",
      "Modeled revenue, cost, and profitability scenarios with NumPy and scikit-learn and assembled Looker Studio dashboards.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "scikit-learn", "Looker Studio"],
    link: { label: "Experience details", href: "/#experience" },
  },
  {
    id: "ms-acm-ibm",
    date: "Oct 2025",
    sortOrder: 5,
    title: "ACM Tech Lead & SJSU × IBM",
    organization: "SJSU ACM · IBM Watson",
    orgCode: "ACM",
    category: "Hackathon",
    shortSummary: "Led ACM technical workshops and built AdvisrAI.",
    details: [
      "Appointed Technology Lead for the SJSU Computer Science Club (ACM), running hands-on React, Docker, and AI workshops.",
      "Co-built AdvisrAI at the SJSU × IBM Watson Orchestrate Hackathon (October 2025), chaining watsonx Orchestrate skills for academic advising.",
    ],
    projectSlug: "advisrai",
    eventId: "sjsu-ibm",
    link: { label: "Inspect AdvisrAI", href: "/projects/advisrai/" },
  },
  {
    id: "ms-marketpulse",
    date: "Oct 2025",
    sortOrder: 6,
    title: "MarketPulse Study Begins",
    organization: "Independent / ML Research",
    orgCode: "MP",
    category: "Research",
    shortSummary: "Started empirical evaluation of financial forecasting models.",
    details: [
      "Originated from CS 171 machine learning work comparing simple baselines against linear regression, random forests, and PyTorch LSTMs.",
      "Expanded into a 282-fold purged walk-forward study (355,320 saved forecasts) with Holm multiple-testing correction.",
    ],
    projectSlug: "marketpulse",
    link: { label: "Read MarketPulse", href: "/projects/marketpulse/" },
  },
  {
    id: "ms-scoop",
    date: "Nov 2025",
    sortOrder: 7,
    title: "2nd Place ($5,000) · Scoop AI",
    organization: "Scoop AI · Berkeley",
    orgCode: "SCP",
    category: "Hackathon",
    shortSummary: "Parallel placed 2nd and won $5,000 at Scoop AI Hackathon.",
    details: [
      "Co-built and pitched Parallel—a shared workspace pairing teams with bounded AI agents—earning 2nd Place and a $5,000 prize on November 23, 2025.",
    ],
    projectSlug: "parallel",
    eventId: "scoop-ai",
    link: { label: "Inspect Parallel", href: "/projects/parallel/" },
  },
  {
    id: "ms-trae-cyber",
    date: "Dec 2025",
    sortOrder: 8,
    title: "Grand Winner · TRAE Friends",
    organization: "TRAE · Cyber Hacks",
    orgCode: "TR",
    category: "Hackathon",
    shortSummary: "Parallel won TRAE Friends; led Cyber Hacks 2025 at SJSU.",
    details: [
      "Won Official Grand Winner with Parallel at Meet the Vibes with TRAE Friends @ Silicon Valley (Plug and Play Tech Center, Sunnyvale).",
      "Served as Lead Organizer for Cyber Hacks 2025 at SJSU, raising $1,500 in departmental support for ~80 student participants.",
    ],
    projectSlug: "parallel",
    eventId: "trae-friends",
    link: { label: "See hackathon details", href: "/#achievements" },
  },
  {
    id: "ms-aiml-tutor",
    date: "Jan 2026",
    sortOrder: 9,
    title: "AI Lead & CS Tutor",
    organization: "AI/ML Club · CSSL",
    orgCode: "AI",
    category: "Leadership",
    shortSummary: "Became AI Lead at SJSU AI/ML Club and joined CSSL.",
    details: [
      "Named AI Lead of SJSU's AI & Machine Learning Club, mentoring student project teams from concept to working demo.",
      "Joined the SJSU Computer Science Study Lab as a CS Tutor covering Python, Java, algorithms, databases, and ML.",
    ],
    link: { label: "Leadership & teaching", href: "/#teaching" },
  },
  {
    id: "ms-feb-hacks",
    date: "Feb 2026",
    sortOrder: 10,
    title: "Continual Learning & Snowflake",
    organization: "Devpost · Llama Lounge",
    orgCode: "CL",
    category: "Hackathon",
    shortSummary: "Two Parallel track wins; built Orq at Snowflake.",
    details: [
      "Parallel won Best Use of Composio and Best Voice Agent Using Plivo at the Continual Learning Hackathon (Feb 2026).",
      "Built Orq—an @mention multi-agent workspace integrating Snowflake Cortex and Skyfire—at the Llama Lounge Hackathon at Snowflake (Feb 27, 2026).",
    ],
    projectSlug: "orq",
    eventId: "continual-learning",
    link: { label: "Explore Orq", href: "/projects/orq/" },
  },
  {
    id: "ms-spring-2026",
    date: "Spring 2026",
    sortOrder: 11,
    title: "ML TA & SpartUp Incubator",
    organization: "CS 171 · SJSU SpartUp",
    orgCode: "ML",
    category: "Teaching",
    shortSummary: "Taught CS 171 ML and completed SpartUp Incubator.",
    details: [
      "Served as Undergraduate Teaching Assistant for CS 171 (Machine Learning) for ~80 students.",
      "Completed the SJSU SpartUp Incubator cohort (certificate dated March 8, 2026).",
    ],
    link: { label: "SpartUp & beyond", href: "/#beyond" },
  },
  {
    id: "ms-memoryfence-ll",
    date: "May 2026",
    sortOrder: 12,
    title: "MemoryFence & L&L Products",
    organization: "Independent Research · L&L",
    orgCode: "MF",
    category: "Research",
    shortSummary: "Started MemoryFence research and Summer IT internship.",
    details: [
      "Initiated MemoryFence in May 2026 to study whether attacker instructions survive source deletion in derived AI agent memories.",
      "Worked as an IT Intern at L&L Products in Romeo, Michigan (May 26 – August 12, 2026) on label migration, Oracle quality plans, SQL validation, and UAT.",
    ],
    projectSlug: "memoryfence",
    link: { label: "Read MemoryFence", href: "/projects/memoryfence/" },
  },
  {
    id: "ms-aug-sep-2026",
    date: "Aug–Sep 2026",
    sortOrder: 13,
    title: "Head CS Tutor & 1st Place SafetyLens",
    organization: "CSSL · Executable World",
    orgCode: "SL",
    category: "Hackathon",
    shortSummary: "Promoted to Head CS Tutor; SafetyLens won 1st Place.",
    details: [
      "Promoted to Head Computer Science Tutor at SJSU CSSL in August 2026, mentoring six tutors.",
      "Co-built SafetyLens, winning 1st Place at The Executable World Hackathon in September 2026.",
    ],
    projectSlug: "safetylens",
    eventId: "executable-world",
    link: { label: "Inspect SafetyLens", href: "/projects/safetylens/" },
  },
  {
    id: "ms-fall-2026",
    date: "Fall 2026",
    sortOrder: 14,
    title: "PixelSense, CampusFit & SVBC",
    organization: "SJSU · Silicon Valley",
    orgCode: "SV",
    category: "Engineering",
    shortSummary: "Shipped local-first apps and pitched Orq in Silicon Valley.",
    details: [
      "Built PixelSense (CS 152 local-first photo editing studio) and CampusFit (CS 122 College Scorecard explorer & decision simulator).",
      "Presented Orq at the Silicon Valley Business Competition 2026 and continued MemoryFence & MarketPulse validation releases.",
    ],
    projectSlug: "pixelsense",
    link: { label: "Inspect PixelSense", href: "/projects/pixelsense/" },
  },
];

export const hackathonEvents: HackathonEvent[] = [
  {
    id: "executable-world",
    name: "The Executable World Hackathon",
    date: "September 2026",
    location: "San Francisco Bay Area",
    projectSlug: "safetylens",
    projectName: "SafetyLens",
    awardSummary: "1st Place",
    awardTier: "winner",
    shortDescription:
      "Built an incident-review safety prototype uniting pose detection, cited SOPs, and human-approved simulated responses.",
    whatWeBuilt:
      "SafetyLens connects local MediaPipe pose tracking and uploaded video analysis to a FastAPI backend, retrieved SOP procedures, operator review gates, and PDF audit exports.",
    myContributions:
      "Owned backend/database architecture and application integration: video processing, multimodal provider workflows, SOP retrieval with citations, human approval gates, simulated execution, and PDF audit reporting.",
    cover: {
      id: "exec-world-cover",
      src: "/images/projects/safetylens-response.webp",
      alt: "SafetyLens incident response review interface showing procedure citations and human approval gates",
      caption: "SafetyLens Response Center UI: evidence review, policy citations, and simulated action approvals.",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center top",
      eventId: "executable-world",
    },
    gallery: [
      {
        id: "exec-world-gal-1",
        src: "/images/projects/safetylens-response.webp",
        alt: "SafetyLens verified incident response interface",
        caption: "Operator review interface linking evidence clips, SOP citations, and simulated actions.",
        aspect: "16/10",
        fit: "contain",
        eventId: "executable-world",
      },
      {
        id: "exec-world-gal-2",
        src: "/images/projects/safetylens-overview.webp",
        alt: "SafetyLens operations overview screen",
        caption: "Operations overview tracking incident state and review status.",
        aspect: "16/10",
        fit: "contain",
        eventId: "executable-world",
      },
    ],
    videos: [
      {
        id: "safetylens-pitch-vid",
        title: "SafetyLens — Team Pitch Video",
        subtitle: "YouTube · Team presentation",
        provider: "youtube",
        embedUrl: "https://www.youtube-nocookie.com/embed/8DRMEeQYebk",
        watchUrl: "https://www.youtube.com/watch?v=8DRMEeQYebk",
        thumbnail: "/images/projects/safetylens-overview.webp",
        alt: "SafetyLens team pitch video preview",
        note: "Team pitch demonstrating the workplace safety prototype workflow (simulated external actions).",
      },
    ],
    links: [
      { label: "LinkedIn announcement", url: "https://www.linkedin.com/posts/yugmore13_hackathon-artificialintelligence-computervision-activity-7507927503395717120-ArCc", kind: "linkedin" },
      { label: "SafetyLens GitHub", url: "https://github.com/Yug-More/SafetyLens", kind: "github" },
    ],
    verificationNote: "First place corroborated by LinkedIn announcement and repository docs; exact AWS credit vs cash breakdown noted in private review checklist.",
  },
  {
    id: "trae-friends",
    name: "Meet the Vibes with TRAE Friends @ Silicon Valley",
    date: "December 2025",
    location: "Plug and Play Tech Center, Sunnyvale",
    projectSlug: "parallel",
    projectName: "Parallel",
    awardSummary: "1st Place · Official Grand Winner",
    awardTier: "winner",
    shortDescription:
      "Pitch and live product demo of Parallel's collaborative AI workspace, awarded Official Grand Winner at Plug and Play.",
    whatWeBuilt:
      "A live team workspace integrating shared project conversations, task tracking, persistent context, and bounded agent workflows.",
    myContributions:
      "Led frontend product architecture, demo choreography, and live presentation alongside teammates Sean Aminov, Severin Spagnola, and Nayab Hossain.",
    cover: {
      id: "trae-cover",
      src: "/images/hackathons/trae-friends/trae-winner.webp",
      alt: "Parallel team on stage at Plug and Play with TRAE Official Winner screen behind them",
      caption: "On stage as Official Winner for Parallel at TRAE Friends @ Silicon Valley (Plug and Play, Sunnyvale).",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center 35%",
      eventId: "trae-friends",
    },
    gallery: [
      {
        id: "trae-gal-1",
        src: "/images/hackathons/trae-friends/trae-winner.webp",
        alt: "Parallel team recognized as TRAE Official Winner on stage",
        caption: "Screen displaying TRAE Official Winner with Parallel's interface at Plug and Play.",
        aspect: "3/2",
        fit: "contain",
        eventId: "trae-friends",
      },
      {
        id: "trae-gal-2",
        src: "/images/hackathons/trae-friends/trae-banner.webp",
        alt: "Team standing in front of the TRAE Friends Silicon Valley banner",
        caption: "Team in front of the TRAE Friends banner after the pitch competition.",
        aspect: "3/2",
        fit: "contain",
        eventId: "trae-friends",
      },
      {
        id: "trae-gal-3",
        src: "/images/hackathons/trae-friends/trae-stage.webp",
        alt: "Parallel pitch presentation on stage at Plug and Play",
        caption: "Pitching Parallel on stage during the TRAE Friends Silicon Valley showcase.",
        aspect: "16/9",
        fit: "contain",
        eventId: "trae-friends",
      },
    ],
    links: [
      { label: "Official event listing", url: "https://luma.com/b1ii8quj", kind: "event" },
      { label: "Team announcement", url: "https://www.linkedin.com/posts/paralleldev_ai-startup-parallel-activity-7405709912682463232-4XuK", kind: "linkedin" },
      { label: "Parallel GitHub", url: "https://github.com/Yug-More/Parallel", kind: "github" },
    ],
  },
  {
    id: "scoop-ai",
    name: "Scoop AI Hackathon Silicon Valley Bowl",
    date: "November 22–23, 2025",
    location: "Berkeley, California",
    projectSlug: "parallel",
    projectName: "Parallel",
    awardSummary: "2nd Place · $5,000 Prize",
    awardTier: "winner",
    shortDescription:
      "48-hour build in Berkeley where Parallel won 2nd Place and a $5,000 prize among Silicon Valley Bowl teams.",
    whatWeBuilt:
      "Initial multi-user workspace pairing collaborators with AI assistants that maintain shared room context and translate conversation into structured tasks.",
    myContributions:
      "Designed and built the frontend interface, shaped product workflows, and co-presented the live stage demo.",
    cover: {
      id: "scoop-cover",
      src: "/images/hackathons/scoop-ai/scoop-check.webp",
      alt: "Team holding the $5,000 2nd place novelty check awarded to Parallel at Scoop AI Hackathon",
      caption: "Holding the $5,000 2nd Place check for Parallel at Scoop AI Hackathon (Nov 23, 2025).",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center 30%",
      eventId: "scoop-ai",
    },
    gallery: [
      {
        id: "scoop-gal-1",
        src: "/images/hackathons/scoop-ai/scoop-check.webp",
        alt: "Team with the $5,000 Scoop AI Hackathon check made out to Parallel",
        caption: "$5,000 2nd Place check awarded to Parallel on November 23, 2025.",
        aspect: "16/9",
        fit: "contain",
        eventId: "scoop-ai",
      },
      {
        id: "scoop-gal-2",
        src: "/images/hackathons/scoop-ai/scoop-stage.webp",
        alt: "Team presenting Parallel on stage at Scoop AI Hackathon",
        caption: "Team introducing Parallel's collaborative AI workspace on stage in Berkeley (Nov 22, 2025).",
        aspect: "3/2",
        fit: "contain",
        eventId: "scoop-ai",
      },
      {
        id: "scoop-gal-3",
        src: "/images/hackathons/scoop-ai/scoop-demo.webp",
        alt: "Live podium demonstration of Parallel at Scoop AI Hackathon",
        caption: "Live product demonstration at the podium during Scoop AI Hackathon.",
        aspect: "3/2",
        fit: "contain",
        eventId: "scoop-ai",
      },
    ],
    links: [
      { label: "Neo News Today results", url: "https://neonewstoday.com/ai/neo-and-spoonos-announce-winners-of-scoop-ai-hackathon-silicon-valley-bowl/", kind: "article" },
      { label: "LinkedIn reflection", url: "https://www.linkedin.com/posts/yugmore13_48-hours-zero-sleep-one-turning-point-activity-7399135503683571712-kQk6", kind: "linkedin" },
      { label: "Official event site", url: "https://scoop.spoonai.io/", kind: "event" },
    ],
  },
  {
    id: "continual-learning",
    name: "Continual Learning Hackathon",
    date: "February 2026",
    location: "San Francisco, California",
    projectSlug: "parallel",
    projectName: "Parallel",
    awardSummary: "2 Track Wins · Composio & Plivo",
    awardTier: "track",
    shortDescription:
      "Won Best Use of Composio and Best Voice Agent Using Plivo for extending Parallel with external tool integrations and voice calls.",
    whatWeBuilt:
      "Added tool-connected memory workflows via Composio and a real-time voice agent path powered by Plivo, Pipecat, and Whisper.",
    myContributions:
      "Co-engineered the full-stack integration and delivered the live track demonstration with Sean Aminov.",
    cover: {
      id: "continual-cover",
      src: "/images/projects/parallel-agents.webp",
      alt: "Parallel local agent coordinator and tool-execution workspace capture",
      caption: "Parallel's agent coordination view (synthetic demonstration records).",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center top",
      eventId: "continual-learning",
    },
    gallery: [
      {
        id: "continual-gal-1",
        src: "/images/projects/parallel-agents.webp",
        alt: "Parallel agent run inspector",
        caption: "Agent execution history and bounded coordination view in Parallel.",
        aspect: "16/10",
        fit: "contain",
        eventId: "continual-learning",
      },
      {
        id: "continual-gal-2",
        src: "/images/projects/parallel-approval.webp",
        alt: "Parallel owner approval view",
        caption: "Owner confirmation workflow gating proposed tasks before commit.",
        aspect: "16/10",
        fit: "contain",
        eventId: "continual-learning",
      },
    ],
    links: [
      { label: "Devpost submission", url: "https://devpost.com/software/parallel", kind: "devpost" },
      { label: "LinkedIn announcement", url: "https://www.linkedin.com/posts/yugmore13_68-teams-200-hackers-two-track-wins-activity-7426742140065693697--u9G", kind: "linkedin" },
    ],
  },
  {
    id: "snowflake-llama-lounge",
    name: "Llama Lounge Hackathon at Snowflake",
    date: "February 27, 2026",
    location: "Snowflake Silicon Valley",
    projectSlug: "orq",
    projectName: "Orq",
    awardSummary: "Hackathon Build & Demo",
    awardTier: "build",
    shortDescription:
      "Built Orq—an @mention-driven agentic workspace connecting CrewAI crews, Snowflake Cortex NLP, Composio, and Skyfire payments.",
    whatWeBuilt:
      "A collaborative room-based platform where teams invoke @orq to route tasks across CrewAI multi-agent pipelines, OAuth integrations, Snowflake Cortex SQL/NLP, and Skyfire USDC micropayments.",
    myContributions:
      "Collaborated across full-stack product workflows, frontend integration, and Snowflake Cortex / multi-agent pitch presentation.",
    cover: {
      id: "snowflake-cover",
      src: "/images/hackathons/snowflake/snowflake-team.webp",
      alt: "Team standing in front of Snowflake backdrop during Llama Lounge Hackathon",
      caption: "Team at the Llama Lounge Hackathon hosted at Snowflake (Feb 2026), where Orq was built.",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center 30%",
      eventId: "snowflake-llama-lounge",
    },
    gallery: [
      {
        id: "snowflake-gal-1",
        src: "/images/hackathons/snowflake/snowflake-team.webp",
        alt: "Team posing in front of Snowflake logo wall",
        caption: "Team at Snowflake during the Llama Lounge Hackathon.",
        aspect: "4/3",
        fit: "contain",
        eventId: "snowflake-llama-lounge",
      },
      {
        id: "snowflake-gal-2",
        src: "/images/hackathons/snowflake/snowflake-table.webp",
        alt: "Team working at a table in front of Snowflake backdrop",
        caption: "Building Orq at Snowflake during the Llama Lounge Hackathon.",
        aspect: "16/9",
        fit: "contain",
        eventId: "snowflake-llama-lounge",
      },
    ],
    links: [
      { label: "Orq GitHub repository", url: "https://github.com/SeanAminov/Orq", kind: "github" },
    ],
    verificationNote: "Verified via SeanAminov/Orq README (created Feb 27, 2026). Separate from SafetyLens and The Executable World. Competition placement awaits owner confirmation.",
  },
  {
    id: "sjsu-ibm",
    name: "SJSU × IBM Watson Orchestrate Hackathon",
    date: "October 2025",
    location: "San José State University",
    projectSlug: "advisrai",
    projectName: "AdvisrAI",
    awardSummary: "Team Presentation & Demo",
    awardTier: "finalist",
    shortDescription:
      "Built an academic advising assistant on IBM watsonx Orchestrate to match student coursework and learning preferences.",
    whatWeBuilt:
      "AdvisrAI chains IBM watsonx Orchestrate skills, Watson Assistant dialog flows, and Google Sheets / Python data pipelines to generate semester course plans.",
    myContributions:
      "Co-built the advising workflows, presented the solution to IBM hackathon judges, and delivered the stage demonstration.",
    cover: {
      id: "ibm-cover",
      src: "/images/hackathons/sjsu-ibm/ibm-podium.webp",
      alt: "Yug More presenting AdvisrAI at the SJSU × IBM Watson Orchestrate Hackathon podium",
      caption: "Presenting AdvisrAI at the SJSU × IBM Watson Orchestrate Hackathon (Oct 2025).",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center 25%",
      eventId: "sjsu-ibm",
    },
    gallery: [
      {
        id: "ibm-gal-1",
        src: "/images/hackathons/sjsu-ibm/ibm-podium.webp",
        alt: "Yug More speaking at the SJSU × IBM podium",
        caption: "Presenting the AdvisrAI architecture and advising flow.",
        aspect: "16/9",
        fit: "contain",
        eventId: "sjsu-ibm",
      },
      {
        id: "ibm-gal-2",
        src: "/images/hackathons/sjsu-ibm/ibm-stage.webp",
        alt: "AdvisrAI slide on stage with IBM and SJSU branding",
        caption: "Stage presentation showing AdvisrAI personalized academic advisor slides.",
        aspect: "3/2",
        fit: "contain",
        eventId: "sjsu-ibm",
      },
      {
        id: "ibm-gal-3",
        src: "/images/hackathons/sjsu-ibm/ibm-team.webp",
        alt: "AdvisrAI team on stage at SJSU × IBM event",
        caption: "Team Q&A on stage at the SJSU × IBM Watson Hackathon.",
        aspect: "4/3",
        fit: "contain",
        eventId: "sjsu-ibm",
      },
    ],
    videos: [
      {
        id: "advisrai-demo-vid",
        title: "AdvisrAI — Product Demo Recording",
        subtitle: "IBM watsonx Orchestrate walkthrough",
        provider: "drive",
        embedUrl: "https://drive.google.com/file/d/15xhSaDe8FiDZ7BQ2r09xg05132P6O_qP/preview",
        watchUrl: "https://drive.google.com/file/d/15xhSaDe8FiDZ7BQ2r09xg05132P6O_qP/view?usp=sharing",
        thumbnail: "/images/projects/advisrai-demo.webp",
        alt: "AdvisrAI demonstration video thumbnail",
      },
    ],
    links: [
      { label: "AdvisrAI GitHub", url: "https://github.com/Yug-More/AdvisrAI-IBMWatson-Orchestrate", kind: "github" },
      { label: "Presentation slides (Gamma)", url: "https://gamma.app/docs/AdvisrAI-39pcci2tfla8r8z?mode=doc", kind: "slides" },
    ],
    verificationNote: "Historical portfolio noted 2nd place among 63 selected participants; awaiting primary organizer confirmation before displaying placement publicly.",
  },
];

export const awards: Award[] = [
  {
    id: "award-exec-world",
    eventId: "executable-world",
    title: "The Executable World Hackathon",
    placement: "1st Place",
    projectName: "SafetyLens",
    date: "September 2026",
    sourceUrl: "https://www.linkedin.com/posts/yugmore13_hackathon-artificialintelligence-computervision-activity-7507927503395717120-ArCc",
  },
  {
    id: "award-trae",
    eventId: "trae-friends",
    title: "Meet the Vibes with TRAE Friends @ Silicon Valley",
    placement: "1st Place · Official Grand Winner",
    projectName: "Parallel",
    date: "December 2025",
    sourceUrl: "https://luma.com/b1ii8quj",
  },
  {
    id: "award-scoop",
    eventId: "scoop-ai",
    title: "Scoop AI Hackathon Silicon Valley Bowl",
    placement: "2nd Place",
    prize: "$5,000",
    projectName: "Parallel",
    date: "November 2025",
    sourceUrl: "https://neonewstoday.com/ai/neo-and-spoonos-announce-winners-of-scoop-ai-hackathon-silicon-valley-bowl/",
  },
  {
    id: "award-continual",
    eventId: "continual-learning",
    title: "Continual Learning Hackathon",
    placement: "Two Track Awards (Composio & Plivo)",
    projectName: "Parallel",
    date: "February 2026",
    sourceUrl: "https://devpost.com/software/parallel",
  },
];

export const experiences: ProfessionalExperience[] = [
  {
    id: "ll-products",
    company: "L&L Products",
    orgCode: "LL",
    role: "IT Intern",
    dates: "May 26, 2026 – August 12, 2026",
    location: "Romeo, Michigan",
    summary:
      "Supported manufacturing IT operations across production-label migration, Oracle quality inspection digitization, enterprise integration design, and HCM data mapping.",
    highlights: [
      "Worked on production-label migration from Loftware to CODESOFT, writing JavaScript formatting and SQL queries for barcodes and customer label data.",
      "Built and tested three data collection plans for an Oracle production recording system with SQL validation to digitize paper quality checks, joining production teams for user acceptance testing (UAT).",
      "Contributed to HubSpot-to-Oracle integration design using Airbyte and MySQL, covering schema mappings, data cleansing, and validation.",
      "Mapped employee, payroll, and tax records for an Oracle-to-Paylocity HCM transition and validated REST API endpoints in Postman.",
    ],
    workflowSteps: [
      { step: "Map", detail: "Audit label template fields, source database columns, and customer compliance requirements." },
      { step: "Validate", detail: "Verify JavaScript formatting logic and SQL-driven data bindings against expected production output." },
      { step: "Review (UAT)", detail: "Test representative labels and digital quality collection plans directly with plant production teams." },
    ],
    stack: ["Oracle", "SQL", "MySQL", "JavaScript", "CODESOFT", "Loftware", "Airbyte", "Paylocity", "HubSpot", "Postman"],
    photo: {
      id: "ll-plant-photo",
      src: "/images/experience/ll-products/ll-products-plant.webp",
      alt: "Yug More wearing safety glasses and high-visibility vest inside an L&L Products manufacturing facility",
      caption: "On-site during the Summer 2026 IT internship at L&L Products in Romeo, Michigan.",
      aspect: "3/4",
      fit: "cover",
      objectPosition: "center 18%",
    },
  },
  {
    id: "prabha-engineering",
    company: "Prabha Engineering Private Limited",
    orgCode: "PE",
    role: "Data Analytics Intern",
    dates: "June 2025 – August 2025",
    location: "Pune, India",
    summary:
      "Built automated Python reporting pipelines, scenario-modeling notebooks, and executive dashboards to support manufacturing and market-expansion analysis.",
    highlights: [
      "Built a Python and Pandas pipeline to clean, reconcile, and aggregate monthly financial datasets for recurring leadership reporting.",
      "Modeled projected revenue, cost, and margin scenarios with NumPy and scikit-learn to evaluate European automotive market-entry questions (projected scenarios only, not realized savings).",
      "Assembled Looker Studio dashboards unifying financial, operational, and scenario metrics for decision review.",
    ],
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "Looker Studio"],
  },
];

export const leadershipRoles: LeadershipExperience[] = [
  {
    id: "lead-head-tutor",
    role: "Head Computer Science Tutor",
    organization: "SJSU Computer Science Study Lab",
    dates: "August 2026 – Present",
    summary:
      "Mentor six peer CS tutors, coordinate daily study-lab operations, and coach students through algorithms, OOP, systems, and machine learning.",
    highlights: [
      "Promoted after one semester as a CS tutor.",
      "Co-design debugging strategies that build student independence.",
    ],
  },
  {
    id: "lead-ai-club",
    role: "AI Lead",
    organization: "AI & Machine Learning Club · SJSU",
    dates: "January 2026 – Present",
    summary:
      "Lead technical sessions on machine learning and generative AI systems, mentoring student teams from early experiment to working demo.",
    highlights: [
      "Hands-on workshops bridging model evaluation and application engineering.",
      "Project mentorship across applied ML and agent workflows.",
    ],
  },
  {
    id: "lead-acm",
    role: "Technology Lead",
    organization: "Computer Science Club (ACM) · SJSU",
    dates: "October 2025 – Present",
    summary:
      "Deliver practical workshops across React, Docker, full-stack web architecture, and developer tooling, plus help coordinate industry visits.",
    highlights: [
      "Tooling-first workshops focused on runnable code rather than slideware.",
      "Helped coordinate ACM technical community programming and industry exposure.",
    ],
  },
  {
    id: "lead-cyber-ra",
    role: "Lead Organizer · Cyber Hacks 2025 & Resident Advisor",
    organization: "San José State University",
    dates: "July 2024 – May 2026",
    summary:
      "Raised $1,500 from the CS department to run Cyber Hacks 2025 (~80 students) covering secure coding and systems security; served two years as a Resident Advisor.",
    highlights: [
      "Cyber Hacks 2025: designed security challenges in memory protection, validation, and cryptography.",
      "Resident Advisor (Jul 2024 – May 2026): supported a 1,000+ student residential community and 25+ programs per term.",
    ],
  },
];

export const beyondItems: BeyondItem[] = [
  {
    id: "spartup-incubator",
    title: "SpartUp Incubator",
    category: "Student Entrepreneurship",
    date: "Spring 2026 (Completed March 2026)",
    summary:
      "Completed the SJSU SpartUp Incubator program, sharpening product discovery, user validation, and pitch delivery with fellow student builders.",
    details: [
      "Awarded the SJSU SpartUp Incubator Certificate of Completion (March 8, 2026).",
      "Practiced customer discovery, iterative scoping, and technical demo storytelling alongside coursework and hackathons.",
    ],
    containCover: true,
    photo: {
      id: "spartup-cert-photo",
      src: "/images/beyond/spartup-certificate.webp",
      alt: "Yug More and teammates holding SJSU SpartUp Incubator Certificates of Completion",
      caption: "Receiving the SpartUp Incubator Certificate of Completion at San José State University (March 2026).",
      aspect: "4/3",
      fit: "contain",
    },
  },
  {
    id: "yc-visit",
    title: "Y Combinator Visit & Application",
    category: "Startup Ecosystem",
    date: "Spring 2026",
    summary:
      "Visited Y Combinator during Bay Area builder events and submitted Parallel's Spring 2026 application video (ecosystem exposure and application only—no acceptance implied).",
    details: [
      "Attended Bay Area builder gatherings at Y Combinator alongside fellow student founders.",
      "Co-presented Parallel's 1-minute Spring 2026 YC application video with Sean Aminov.",
    ],
    photo: {
      id: "yc-visit-photo",
      src: "/images/beyond/yc-visit.webp",
      alt: "Yug More and teammates standing by the orange Y Combinator sign during a Bay Area visit",
      caption: "Visiting Y Combinator in the Bay Area during a student/builder event (ecosystem visit, not program acceptance).",
      aspect: "4/3",
      fit: "cover",
      objectPosition: "center 30%",
    },
    links: [
      { label: "Watch YC application pitch", url: "https://www.youtube.com/watch?v=BCP2kmdBVRU", kind: "video" },
    ],
  },
  {
    id: "industry-visits",
    title: "Google & Meta Industry Visits",
    category: "ACM Industry Exposure",
    date: "2025 – 2026",
    summary:
      "Participated in Bay Area campus-to-industry exposure visits through SJSU ACM—helping lead a Google visit with Waymo autonomous-vehicle exposure and visiting Meta (industry visits only, not employment).",
    details: [
      "Connected SJSU computer science students with working engineers and applied systems teams in Silicon Valley.",
      "Helped coordinate ACM's Google campus visit, including exposure to Waymo autonomous systems, alongside a Meta campus visit.",
      "Note: Authentic visit photos from the original archive were not available during this rebuild and will be added once verified.",
    ],
  },
  {
    id: "cyber-hacks",
    title: "Cyber Hacks 2025",
    category: "Student Hackathon Organizing",
    date: "December 2025",
    summary:
      "Led organization and $1,500 departmental fundraising for SJSU's student cybersecurity hackathon (~80 participants).",
    details: [
      "Coordinated challenge design spanning systems security, memory safety, input validation, and applied cryptography.",
      "Managed logistics, mentorship, and judging for nearly 80 undergraduate builders at SJSU.",
    ],
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    slug: "pixelsense",
    name: "PixelSense",
    category: "Local-First Photo Studio · CS 152",
    tagline: "Deterministic tone and color studio running entirely in the browser with a phrase-based editing assistant.",
    summary:
      "A local-first photo editing studio built for CS 152 (Programming Paradigms) that measures image luminance and color cast, recommends bounded adjustments, and exports full-resolution edits without uploading images.",
    status: "CS 152 Project · Web & SwiftUI",
    repoUrl: "https://github.com/Yug-More/PixelSense",
    cover: {
      id: "pixelsense-cover",
      src: "/images/projects/pixelsense-app.webp",
      alt: "PixelSense browser studio showing Smart Auto photo adjustments, histogram, and before/after controls",
      caption: "Genuine local build capture of PixelSense running in Chromium with the built-in Alpine Lake sample.",
      aspect: "16/10",
      fit: "contain",
    },
    gallery: [
      {
        id: "pixelsense-gal-1",
        src: "/images/projects/pixelsense-app.webp",
        alt: "PixelSense photo studio UI",
        caption: "PixelSense interface: adaptive deterministic modes, luminance histogram, and phrase assistant.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    problem:
      "Many modern photo editors either obscure how edits are applied or require cloud uploads. PixelSense explores transparent, deterministic image-processing rules paired with an inspectable five-stage pipeline.",
    implementation: [
      "Samples a downscaled image copy to compute median/mean luminance, 10th/90th percentiles, clipping, saturation, and muted-pixel color cast—using deterministic heuristics rather than machine learning.",
      "Provides six adaptive presets (Smart Auto, Portrait, Landscape, Low Light, Cinematic, Natural) plus manual exposure, contrast, highlights, shadows, temperature, tint, and vibrance sliders.",
      "Includes a rules-based natural-language phrase parser supporting deterministic undoable commands (e.g., 'Make this photo brighter and warmer') and portable JSON edit recipes.",
      "Also includes a SwiftUI iPhone prototype codebase where physical-device PhotoKit save validation remains pending.",
    ],
    myContributions:
      "Co-built the editing studio, deterministic image pipeline, browser workspace, and recipe export architecture.",
    results: [
      "Complete browser-based pipeline supporting real-time preview, luminance histogram, clipping overlay, and full-resolution PNG/JPEG export.",
      "Deterministic phrase parser and Vitest/Playwright browser check suite verified in the public repository.",
    ],
    limitations: [
      "Deterministic rules cannot recover clipped highlights or out-of-focus blur.",
      "Adaptive modes do not perform semantic face or sky segmentation.",
      "Physical-device PhotoKit save-back validation for the companion iOS target remains pending.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "HTML5 Canvas", "SwiftUI", "Vitest"],
    links: [
      { label: "PixelSense GitHub", url: "https://github.com/Yug-More/PixelSense", kind: "github" },
    ],
  },
  {
    slug: "campusfit",
    name: "CampusFit",
    category: "Data Platform · CS 122",
    tagline: "College Scorecard explorer and preference-weighted decision simulator for comparing U.S. universities.",
    summary:
      "A Python and Flask platform built for CS 122 that normalizes official U.S. Department of Education College Scorecard records into a searchable explorer and a weighted decision simulator.",
    status: "CS 122 Final Project · Complete",
    repoUrl: "https://github.com/Yug-More/CampusFit",
    cover: {
      id: "campusfit-cover",
      src: "/images/projects/campusfit-explorer.webp",
      alt: "CampusFit College Explorer interface filtering institutions by state, type, tuition, and graduation rate",
      caption: "Genuine screenshot of CampusFit's College Explorer filtering College Scorecard records.",
      aspect: "16/10",
      fit: "contain",
    },
    gallery: [
      {
        id: "campusfit-gal-1",
        src: "/images/projects/campusfit-explorer.webp",
        alt: "CampusFit College Explorer table and filter controls",
        caption: "College Explorer with combined location, tuition, graduation-rate, and enrollment filters plus CSV export.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "campusfit-gal-2",
        src: "/images/projects/campusfit-simulator.webp",
        alt: "CampusFit Decision Simulator with weighted rankings and Matplotlib chart",
        caption: "Decision Simulator weighting affordability, graduation rate, and earnings.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    problem:
      "Prospective students often piece together tuition, graduation rates, and post-graduation earnings across inconsistent reporting years and fragmented portals.",
    implementation: [
      "Built official College Scorecard API ingestion retrieving 6,196 operating institutions into validated local CSV caches with separate JSON metadata and fallback cache preservation.",
      "Implemented multi-criteria filtering (city, state, control type, tuition, graduation rate, enrollment), sorting across six dimensions, college detail profiles, and full-result CSV exports.",
      "Partnered with Sean Aminov, who built the weighted Decision Simulator, pandas scoring model, and Matplotlib visual comparisons.",
    ],
    myContributions:
      "Owned College Scorecard API retrieval, local CSV/metadata storage, College Explorer search/filtering/sorting, profile pages, CSV export, and the shared partner data contract.",
    results: [
      "Covers 6,196 operating institutions (December 1, 2026 refresh) alongside a committed local demonstration dataset for key-free runs.",
      "Honest missing-value display and explicit 'Hide colleges with missing data' controls prevent silent gaps from distorting rankings.",
    ],
    limitations: [
      "Scorecard metrics depend on federal reporting coverage; missing values vary across smaller or specialized institutions.",
      "Decision Simulator weights reflect user-selected priorities rather than predictive admissions advice.",
    ],
    stack: ["Python", "Flask", "Pandas", "Matplotlib", "Jinja2", "REST API"],
    links: [
      { label: "CampusFit GitHub", url: "https://github.com/Yug-More/CampusFit", kind: "github" },
    ],
  },
  {
    slug: "advisrai",
    name: "AdvisrAI",
    category: "Applied AI · SJSU × IBM",
    tagline: "Academic advising assistant built on IBM watsonx Orchestrate to personalize semester course plans.",
    summary:
      "A team-built academic advising workflow created at the SJSU × IBM Watson Orchestrate Hackathon (October 2025) to match course recommendations to each student's major and learning preferences.",
    status: "Hackathon Prototype · SJSU × IBM",
    repoUrl: "https://github.com/Yug-More/AdvisrAI-IBMWatson-Orchestrate",
    cover: {
      id: "advisrai-cover",
      src: "/images/projects/advisrai-demo.webp",
      alt: "AdvisrAI demonstration frame showing IBM watsonx Orchestrate advising interface",
      caption: "Frame from the AdvisrAI IBM watsonx Orchestrate demonstration recording.",
      aspect: "16/10",
      fit: "contain",
    },
    gallery: [
      {
        id: "advisrai-gal-1",
        src: "/images/projects/advisrai-demo.webp",
        alt: "AdvisrAI IBM watsonx Orchestrate demo",
        caption: "AdvisrAI advising workflow in IBM watsonx Orchestrate.",
        aspect: "16/9",
        fit: "contain",
      },
      {
        id: "advisrai-gal-2",
        src: "/images/hackathons/sjsu-ibm/ibm-podium.webp",
        alt: "Yug More presenting AdvisrAI at SJSU × IBM",
        caption: "Presenting AdvisrAI to hackathon judges at SJSU.",
        aspect: "16/9",
        fit: "contain",
      },
    ],
    problem:
      "Degree audit sheets list prerequisites, but rarely help students weigh whether a section emphasizes hands-on labs, projects, or theoretical lectures alongside workload.",
    implementation: [
      "Chained IBM watsonx Orchestrate automation skills and Watson Assistant dialog flows to collect student goals, major, and completed courses.",
      "Integrated Google Sheets course catalogs and Python processing via IBM Cloud Functions to surface tailored semester schedules.",
    ],
    myContributions:
      "Co-designed the advising workflow, built integration scripts, and led the live stage presentation to IBM judges.",
    results: [
      "Completed an end-to-end advising prototype with live video walkthrough and judge slide deck at the October 2025 SJSU × IBM Hackathon.",
    ],
    limitations: [
      "Hackathon prototype relying on curated sample course-catalog sheets rather than live university registrar integration.",
      "Historical 2nd-place mention from the earlier portfolio awaits primary organizer verification.",
    ],
    stack: ["IBM watsonx Orchestrate", "Watson Assistant", "Python", "Google Sheets API", "IBM Cloud Functions"],
    videos: [
      {
        id: "advisrai-video",
        title: "AdvisrAI — Product Demo",
        subtitle: "IBM watsonx Orchestrate walkthrough",
        provider: "drive",
        embedUrl: "https://drive.google.com/file/d/15xhSaDe8FiDZ7BQ2r09xg05132P6O_qP/preview",
        watchUrl: "https://drive.google.com/file/d/15xhSaDe8FiDZ7BQ2r09xg05132P6O_qP/view?usp=sharing",
        thumbnail: "/images/projects/advisrai-demo.webp",
        alt: "AdvisrAI demo preview",
      },
    ],
    links: [
      { label: "AdvisrAI GitHub", url: "https://github.com/Yug-More/AdvisrAI-IBMWatson-Orchestrate", kind: "github" },
      { label: "Judge Slides (Gamma)", url: "https://gamma.app/docs/AdvisrAI-39pcci2tfla8r8z?mode=doc", kind: "slides" },
    ],
  },
  {
    slug: "orq",
    name: "Orq",
    category: "Multi-Agent Workspace · Snowflake",
    tagline: "@mention-driven collaborative workspace connecting CrewAI crews, Snowflake Cortex NLP, and OAuth apps.",
    summary:
      "An agentic workspace built for the Llama Lounge Hackathon at Snowflake (February 2026) and later pitched at the Silicon Valley Business Competition, letting teams trigger multi-agent pipelines directly inside shared rooms.",
    status: "Hackathon & Competition Prototype",
    repoUrl: "https://github.com/SeanAminov/Orq",
    cover: {
      id: "orq-cover",
      src: "/images/projects/orq-pitch.webp",
      alt: "Orq Silicon Valley Business Competition 2026 pitch slide: Intent to Execution",
      caption: "Frame from the Orq Silicon Valley Business Competition 2026 presentation.",
      aspect: "16/10",
      fit: "contain",
    },
    gallery: [
      {
        id: "orq-gal-1",
        src: "/images/projects/orq-pitch.webp",
        alt: "Orq Silicon Valley Business Competition pitch",
        caption: "Orq pitch presentation: 'Intent to Execution — Orchestration layer for agentic collaboration.'",
        aspect: "16/9",
        fit: "contain",
      },
      {
        id: "orq-gal-2",
        src: "/images/hackathons/snowflake/snowflake-team.webp",
        alt: "Team at Llama Lounge Hackathon at Snowflake",
        caption: "Team at Snowflake during the February 2026 Llama Lounge Hackathon.",
        aspect: "4/3",
        fit: "contain",
      },
    ],
    problem:
      "Switching between standalone AI chat windows and team workspaces breaks context when multiple people need shared tool outputs, data queries, and budget visibility.",
    implementation: [
      "FastAPI + SQLAlchemy backend paired with a React 19 / Vite / Framer Motion room interface and JWT cookie sessions.",
      "Routes @orq mentions to CrewAI multi-agent pipelines, Composio OAuth integrations (Gmail, Docs, Drive, Calendar, GitHub), Snowflake Cortex SQL/NLP functions, and optional Skyfire USDC micropayments.",
    ],
    myContributions:
      "Collaborated on full-stack product workflows, frontend components, and competition pitches at Snowflake and Silicon Valley Business Competition.",
    results: [
      "Demonstrated end-to-end @mention routing, room budget tracking, and multi-agent pipelines at Snowflake (Feb 2026) and SVBC (2026).",
    ],
    limitations: [
      "Hackathon/competition prototype requiring external API keys (OpenAI, Composio, Snowflake, optional Skyfire) for live runs.",
      "Earlier single-repo exploration (`Yug-More/orch`) uses heuristic routing and local JSON storage.",
    ],
    stack: ["React 19", "FastAPI", "CrewAI", "Snowflake Cortex", "Composio", "Skyfire", "SQLAlchemy"],
    videos: [
      {
        id: "orq-svbc-video",
        title: "Orq — Silicon Valley Business Competition 2026 Pitch",
        subtitle: "Pitch recording · Team presentation",
        provider: "drive",
        embedUrl: "https://drive.google.com/file/d/1IqZ9I2jWES_3BfMJYvlDvCESJnpShMEz/preview",
        watchUrl: "https://drive.google.com/file/d/1IqZ9I2jWES_3BfMJYvlDvCESJnpShMEz/view",
        thumbnail: "/images/projects/orq-pitch.webp",
        alt: "Orq pitch recording preview",
      },
    ],
    links: [
      { label: "Orq Team GitHub", url: "https://github.com/SeanAminov/Orq", kind: "github" },
      { label: "Orch Exploration Repo", url: "https://github.com/Yug-More/orch", kind: "github" },
    ],
  },
];

export const additionalProjectArchive = [
  {
    name: "FindIt",
    status: "CS 160 Course Team Project · Active development",
    summary:
      "React Native (Expo) + FastAPI + Supabase + Gemini embeddings lost-and-found mobile app supporting item matching, photo uploads, and claim-lifecycle workflows.",
    url: "https://github.com/Yug-More/find-it",
  },
];
