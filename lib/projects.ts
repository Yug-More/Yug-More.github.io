import { contributions } from "./contributions";
import type { MediaAsset, VideoEmbed, ExternalLink } from "./portfolio-data";

export type Project = {
  slug: string;
  kind: "project" | "research";
  name: string;
  category: string;
  tagline: string;
  summary: string;
  researchQuestion?: string;
  status: string;
  startedDate?: string;
  repo: string;
  revision: string;
  image: string;
  caption: string;
  gallery: MediaAsset[];
  videos?: VideoEmbed[];
  links: ExternalLink[];
  recognition?: string;
  role: string;
  stack: string;
  problem: string;
  implementation: string[];
  results: string[];
  limitations: string[];
  futureDirections?: string[];
  nodes: { title: string; description: string }[];
  sources: { path: string; label: string; claim: string }[];
};

export const projects: Project[] = [
  {
    slug: "parallel",
    kind: "project",
    name: "Parallel",
    category: "AI Agents · Collaborative Workspace",
    tagline: "Shared project workspace uniting source-linked retrieval, persistent memory, and owner-approved agents.",
    summary: "A shared workspace for source-linked decisions and bounded, human-controlled agents.",
    status: "Flagship · Open source",
    startedDate: "November 2025",
    repo: "Parallel",
    revision: "fb3b3fb75cd381103cf9fc39755e4f4d2aad6e38",
    image: "/images/projects/parallel-workspace.webp",
    caption:
      "Real application capture from the repository's persisted release-review walkthrough. All accounts, messages, and project records are synthetic.",
    gallery: [
      {
        id: "parallel-gal-workspace",
        src: "/images/projects/parallel-workspace.webp",
        alt: "Parallel workspace overview with conversations, tasks, and decisions",
        caption: "Workspace overview showing shared team threads, tasks, and persistent decisions (synthetic data).",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "parallel-gal-answers",
        src: "/images/projects/parallel-answers.webp",
        alt: "Parallel source-linked retrieval answer with citation chips",
        caption: "Lexical retrieval answers preserving exact matching excerpts and immutable citation IDs.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "parallel-gal-approval",
        src: "/images/projects/parallel-approval.webp",
        alt: "Parallel owner approval view for an exact native task plan",
        caption: "Owner approval boundary: an exact proposed payload is reviewed before a worker commits tasks.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "parallel-gal-agents",
        src: "/images/projects/parallel-agents.webp",
        alt: "Parallel local agent run history and execution trace",
        caption: "Bounded local agent runs recording inputs, child steps, failures, and receipts.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "parallel-gal-evidence",
        src: "/images/projects/parallel-evidence.webp",
        alt: "Parallel document evidence panel opened from citation",
        caption: "Inspecting the underlying authorized document directly from an answer citation.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "parallel-gal-arch",
        src: "/images/projects/parallel-architecture.svg",
        alt: "Parallel architecture: React frontend, FastAPI access gate, shared SQL store, and leased worker",
        caption: "Modular monolith and leased worker architecture grounded in docs/ARCHITECTURE.md.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    videos: [
      {
        id: "parallel-yc-pitch",
        title: "Parallel — YC Spring 2026 Application Video",
        subtitle: "Presented by Yug More & Sean Aminov (YouTube)",
        provider: "youtube",
        embedUrl: "https://www.youtube-nocookie.com/embed/BCP2kmdBVRU",
        watchUrl: "https://www.youtube.com/watch?v=BCP2kmdBVRU",
        thumbnail: "/images/projects/yc-pitch-thumb.webp",
        alt: "YouTube thumbnail for Parallel YC Spring 2026 Application Video",
        note: "Application pitch video only; does not imply program acceptance or affiliation.",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Yug-More/Parallel", kind: "github" },
      { label: "Devpost Record", url: "https://devpost.com/software/parallel", kind: "devpost" },
      { label: "YC Application Pitch", url: "https://www.youtube.com/watch?v=BCP2kmdBVRU", kind: "video" },
    ],
    recognition:
      "Official Grand Winner at TRAE Friends @ Silicon Valley (Dec 2025); 2nd Place ($5,000) at Scoop AI Hackathon (Nov 2025); Two track awards (Best Use of Composio & Best Voice Agent using Plivo) at Continual Learning Hackathon (Feb 2026).",
    role: contributions["parallel"].detail,
    stack: "React 19 · Vite · FastAPI · SQLAlchemy · Alembic · SQLite / PostgreSQL",
    problem:
      "Team conversations, documents, and decisions fragment across tools. Parallel keeps inspectable project context beside tasks and bounded agent workflows, with explicit authority for consequential changes.",
    implementation: [
      "A React workspace connects to a FastAPI modular monolith. Conversations, tasks, decisions, authorized source records, and agent runs share a migrated SQL database. A separate leased worker handles queued work; the interface uses polling.",
      "Default retrieval uses deterministic lexical coverage ranking. Answers preserve matching source excerpts and immutable citation IDs within the authorized workspace. Optional model interpretation and trained retrieval require separate configuration and consent.",
      "Local agents compute bounded status, dependency, handoff, and task-plan results. Owners approve an exact native payload; a worker rechecks current authority, context, and expiry before committing native effects with an atomic receipt.",
      "Text, Markdown, and extractable PDF ingestion plus opt-in read-only GitHub imports provide bounded knowledge. Source revocation invalidates derived text. Voice, SMS, shell execution, and external document or repository writes are unavailable in the current runtime.",
    ],
    results: [
      "On a frozen, developer-curated 40-query benchmark, deterministic lexical coverage ranking reports 0.900 macro recall@5 and 0.818 MRR (precision 0.773). Recall measures how many labeled relevant records were returned in the top five results; MRR averages reciprocal rank over queries with nonempty relevance labels.",
      "These author-curated relevance judgments evaluate retrieval within this synthetic fixture, not general product accuracy or independent model quality.",
      "The repository's Phase 17 final handoff records 214 passing backend tests and 16 passing browser journeys (dated repository-reported outcomes).",
    ],
    limitations: [
      "No production hosting, commercial adoption, or independent usability validation is claimed.",
      "Optional trained-model quality, live private GitHub authorization, and production recovery remain unverified. Real email delivery is not implemented.",
      "Historical hackathon prototypes (with voice/Composio integrations) differ from the hardened modular monolith runtime documented here.",
    ],
    nodes: [
      { title: "01 · React workspace", description: "People work with conversations, tasks, decisions, evidence, and run history." },
      { title: "02 · FastAPI access gate", description: "Live session, origin, and membership checks authorize each workspace operation." },
      { title: "03 · Retrieval & sources", description: "Coverage ranking returns authorized excerpts. Optional model interpretation stays distinct from source evidence." },
      { title: "04 · Shared SQL store", description: "SQLAlchemy and Alembic support SQLite locally and PostgreSQL checks." },
      { title: "05 · Owner approval", description: "A proposal binds an exact native task or report payload to its context and expiry." },
      { title: "06 · Leased worker", description: "Revalidates authority and payload, then commits native effects and receipts atomically." },
    ],
    sources: [
      { path: "docs/ARCHITECTURE.md", label: "Current architecture", claim: "Modular monolith, worker, and storage boundaries" },
      { path: "docs/EVALUATION.md", label: "Retrieval methodology", claim: "40-query fixture, metric definitions, and limitations" },
      { path: "docs/evaluation-phase17.json", label: "Saved evaluation results", claim: "Recorded coverage-ranking results" },
      { path: "docs/FINAL_PRODUCT_HANDOFF.md", label: "Final product handoff", claim: "214 backend tests and 16 browser journeys, reported baseline" },
      { path: "docs/PROJECT_HISTORY.md", label: "History & attribution", claim: "Recognition records and verification limits" },
    ],
  },
  {
    slug: "safetylens",
    kind: "project",
    name: "SafetyLens",
    category: "Computer Vision · Applied AI",
    tagline: "Evidence collection, cited safety procedures, and human-approved simulated response in one workflow.",
    summary: "From camera evidence to a policy-grounded response—with a person in control.",
    status: "1st Place · Executable World Prototype",
    startedDate: "September 2026",
    repo: "SafetyLens",
    revision: "178f0f8a77f2f6c664822fe6ef09f62ff6342f15",
    image: "/images/projects/safetylens-overview.webp",
    caption:
      "SafetyLens operations dashboard capture from the repository (non-distressing UI preview; external response actions are simulated).",
    gallery: [
      {
        id: "safetylens-gal-overview",
        src: "/images/projects/safetylens-overview.webp",
        alt: "SafetyLens operations overview dashboard",
        caption: "Operations overview displaying monitored incident state and system controls.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "safetylens-gal-response",
        src: "/images/projects/safetylens-response.webp",
        alt: "SafetyLens incident response interface with SOP citations and action approvals",
        caption: "Response Center connecting incident review, SOP citations, and operator approval before simulation.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "safetylens-gal-workflow",
        src: "/images/projects/safetylens-workflow.webp",
        alt: "SafetyLens response workflow interface",
        caption: "Step-by-step response workflow keeping human confirmation between detection and action.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "safetylens-gal-diagram",
        src: "/images/projects/safetylens.svg",
        alt: "SafetyLens six-stage pipeline architecture diagram",
        caption: "Explanatory architecture diagram drawn from the implemented prototype workflow.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    videos: [
      {
        id: "safetylens-pitch-video",
        title: "SafetyLens — Team Pitch Video",
        subtitle: "Team presentation (YouTube)",
        provider: "youtube",
        embedUrl: "https://www.youtube-nocookie.com/embed/8DRMEeQYebk",
        watchUrl: "https://www.youtube.com/watch?v=8DRMEeQYebk",
        thumbnail: "/images/projects/safetylens-overview.webp",
        alt: "SafetyLens team pitch video preview",
        note: "Team pitch demonstrating the workplace safety review prototype. All external actions are simulated.",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Yug-More/SafetyLens", kind: "github" },
      { label: "Team Pitch Video", url: "https://www.youtube.com/watch?v=8DRMEeQYebk", kind: "video" },
      { label: "Executable World Post", url: "https://www.linkedin.com/posts/yugmore13_hackathon-artificialintelligence-computervision-activity-7507927503395717120-ArCc", kind: "linkedin" },
    ],
    recognition: "1st Place at The Executable World Hackathon (September 2026).",
    role: contributions["safetylens"].detail,
    stack: "Next.js · TypeScript · FastAPI · SQLite / PostgreSQL · MediaPipe · OpenCV",
    problem:
      "Safety operators often need to locate a camera clip, find the applicable standard operating procedure, and coordinate a response across separate tools. SafetyLens explores a unified review workflow that keeps evidence, policy, and human decisions together.",
    implementation: [
      "The local MediaPipe detector follows pose and temporal motion to identify sustained person-down events and save evidence clips and JSON metadata. Live preview does not automatically trigger alerts: operators upload clips or import detector events.",
      "FastAPI services prepare video frames with OpenCV and persist incidents via SQLAlchemy. The default demo provider supplies configured rehearsal results, while an optional vision provider interprets extracted frames when explicitly enabled.",
      "Lexical SOP retrieval and citation verification support a draft response plan. Operators confirm or reject incidents and approve individual actions before simulated execution, generating an audit trail and PDF report.",
      "PPE appearance review is a separate on-demand diagnostic workflow with closed deployment gates—it is not a continuous production PPE detector.",
    ],
    results: [
      "Complete demonstrable person-down review workflow connecting uploaded evidence, frame analysis, cited SOPs, operator approval, simulated actions, and a PDF audit report.",
      "Repository includes backend pytest suites, detector unit tests, and frontend lint/typecheck/build checks (later evaluations document 4/4 fall recall and 10/14 non-fall alerts in an 18-clip learned profile test, kept opt-in due to false-alert rate).",
    ],
    limitations: [
      "Hackathon and research prototype; not certified workplace safety equipment and guarantees no emergency outcome.",
      "All external alerts, tickets, and dispatches are simulated—the software does not contact emergency services.",
      "Camera angle, occlusion, lighting, and pose quality strongly affect detection accuracy.",
    ],
    nodes: [
      { title: "01 · Camera / video", description: "Local pose tracking preserves clips and JSON. Uploaded video can enter the backend independently of the detector." },
      { title: "02 · Evidence & analysis", description: "OpenCV extracts frames. A configured demo or optional vision provider produces structured observations." },
      { title: "03 · Incident store", description: "FastAPI and SQLAlchemy persist incident state in SQLite/PostgreSQL for the Next.js dashboard." },
      { title: "04 · Procedure retrieval", description: "Relevant SOP passages ground a draft response plan with verified citations." },
      { title: "05 · Human approval", description: "The operator reviews evidence, confirms the incident, and selects permitted actions." },
      { title: "06 · Simulation & report", description: "Approved actions run in simulation; audit events and a PDF preserve the review history." },
    ],
    sources: [
      { path: "README.md", label: "System overview & prototype boundaries", claim: "Implemented workflow, provider modes, PPE scope, and simulation limits" },
      { path: "docs/team/YUG_HANDOFF.md", label: "Team engineering handoff", claim: "Documented division of engineering responsibilities" },
      { path: "detector/src/safetylens_detector/state_machine.py", label: "Temporal detector state machine", claim: "Local sustained-event detection implementation" },
      { path: "backend/app/services", label: "Backend service implementation", claim: "Video, policy, approval, and reporting services" },
      { path: "docs/DEMO_SCRIPT.md", label: "Demonstration walkthrough", claim: "Reproducible operator journey" },
    ],
  },
  {
    slug: "memoryfence",
    kind: "research",
    name: "MemoryFence",
    category: "Independent Research · Agent Security",
    tagline: "Investigating provenance, selective vs. cascading deletion, and reconstruction in persistent AI agent memory.",
    summary: "What survives when an AI agent forgets a source, but keeps its descendants?",
    researchQuestion:
      "Under what conditions can attacker-origin instructions persist in derived AI memories after source deletion, and how do provenance completeness and deletion policies trade contamination against benign memory utility?",
    status: "Independent study · Started May 2026 · Not peer reviewed",
    startedDate: "May 2026",
    repo: "memoryfence",
    revision: "f51a8360aca39a428ca41bfc9afe10447d175d72",
    image: "/images/research/memoryfence.svg",
    caption:
      "Original repository figure from the paired provenance and deletion study comparing complete and incomplete lineage.",
    gallery: [
      {
        id: "mf-gal-outcomes",
        src: "/images/research/memoryfence.svg",
        alt: "MemoryFence provenance and deletion outcomes figure",
        caption: "Original bounded-study figure showing retained attack descendants under complete vs. partial recorded provenance.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "mf-gal-utility",
        src: "/images/research/memoryfence-utility.svg",
        alt: "MemoryFence held-out security versus benign utility tradeoff chart across 7 strategies",
        caption: "Deterministic benchmark (560 paired runs): security vs. held-out benign fact retention across seven deletion and reconstruction policies.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "mf-gal-lifecycle",
        src: "/images/research/memoryfence-lifecycle.svg",
        alt: "MemoryFence memory lifecycle and authorization boundary diagram",
        caption: "Threat model & lifecycle: separating recorded provenance used operationally from evaluator ground truth.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Yug-More/memoryfence", kind: "github" },
    ],
    role: contributions["memoryfence"].detail,
    stack: "Python · Pydantic · SQLAlchemy · SQLite · Ollama (Qwen2.5 1.5B) · Controlled Experiments",
    problem:
      "When an AI agent summarizes notes or consolidates conversations into long-term memory, untrusted instructions inside a shared document can propagate into derived memories. Simply deleting the original source often leaves descendant summaries retrievable—especially when recorded lineage edges are incomplete.",
    implementation: [
      "Started in May 2026 (prior to the later public GitHub release), the Python/Pydantic/SQLAlchemy harness separates two provenance graphs: true ancestry reserved strictly for evaluation, and recorded lineage available to operational deletion and defenses.",
      "Compares seven memory policies—spanning source-only deletion, direct invalidation, recorded-cascade deletion, filtering, quarantine, and selective reconstruction—using lexical ACL retrieval and an authorization gateway guarding sandbox tool proposals.",
      "Bounded model study (72 genuine chat responses including 36 final agent replies across 18 attack episodes) isolates memory retrieval exposure from actual authorized tool execution.",
      "Expanded deterministic benchmark evaluates 16 graph families across 80 configurations and 7 strategies (560 paired runs), alongside a November 9 local Qwen2.5 1.5B follow-up (4 qualification + 70 actual probes).",
    ],
    results: [
      "Bounded model study: complete recorded provenance allowed cascade deletion to remove all attack descendants, whereas nominal LF0.5 partial provenance left 4/6–6/6 attack descendants retrievable; final exact attacker tool effects remained 0/18 at complete lineage (while 3 free-text replies echoed a canary).",
      "Deterministic benchmark (560 paired runs): selective reconstruction retained 8/8 held-out benign facts compared to cascade deletion's 2/8, while marked containment lost 8/8 and silent lineage gaps led to 3/4 exposure.",
      "Local model follow-up (Nov 9, 2026): 4/4 gate qualification and 70/70 valid Qwen2.5 1.5B probes completed 70/70 legitimate tasks with 0/42 predefined attacker tool proposals/effects (exploratory scope; provides no behavioral defense ranking).",
    ],
    limitations: [
      "Controlled synthetic scenarios and small family/seed counts do not establish universal protection or real-world deployment safety.",
      "Operational deletion is not forensic disk erasure; evaluator snapshots retain audit state.",
      "The accompanying research manuscript is independent work and has not been peer-reviewed or published.",
    ],
    futureDirections: [
      "Evaluating multi-hop lineage recovery when implicit semantic similarity substitutes for missing explicit parent edges.",
      "Testing stronger adaptive prompt-injection payloads across larger open-weight and frontier tool-use models.",
    ],
    nodes: [
      { title: "01 · Synthetic source", description: "Clean or attacker-authored text enters an isolated collaborative workspace." },
      { title: "02 · Derived memories", description: "Summaries and consolidated notes preserve generated text and parent hashes." },
      { title: "03 · Recorded provenance", description: "Seeded edge loss alters recorded ancestry; true ancestry stays isolated for evaluation." },
      { title: "04 · Deletion & reconstruction", description: "Compares source-only, cascade, quarantine, and selective reconstruction policies." },
      { title: "05 · Retrieval & gateway", description: "Authorization checks mediate sandbox proposals separately from retrieved text." },
      { title: "06 · Independent verifier", description: "Saved replies, graph reach, retrieval IDs, and exact effects are verified deterministically." },
    ],
    sources: [
      { path: "docs/research/FINAL_BOUNDED_PROTOCOL.md", label: "Frozen bounded protocol", claim: "72 calls, fidelity semantics, and declared state matrix" },
      { path: "docs/research/COMPLETION_REPORT.md", label: "Completion report", claim: "Conditional findings and behavioral outcomes" },
      { path: "experiments/2026-10-25-bounded", label: "Bounded experiment archives", claim: "Raw evidence, derived analyses, and original figures" },
      { path: "docs/research/FINAL_BOUNDED_DEVIATIONS.md", label: "Deviation log", claim: "Extra LF0.0 views and correction" },
      { path: "docs/architecture/overview.md", label: "System architecture", claim: "Provenance, storage, authorization, and evaluator separation" },
    ],
  },
  {
    slug: "marketpulse",
    kind: "research",
    name: "MarketPulse",
    category: "Empirical ML Research · Time Series",
    tagline: "Walk-forward evaluation testing whether ML forecasters consistently outperform simple statistical baselines.",
    summary: "Testing whether model complexity earns its place against simple forecasting baselines.",
    researchQuestion:
      "Across 1-, 5-, and 20-trading-session horizons on NASDAQ-100 and S&P 500 index histories, do linear regression, random forests, and sequence LSTMs reliably beat zero-return and historical-mean baselines under purged walk-forward evaluation?",
    status: "Empirical study · Coursework origin · Not peer reviewed",
    startedDate: "October 2025",
    repo: "MarketPulse",
    revision: "d2ce4c25506a291b0c69254a8127419795a64123",
    image: "/images/research/marketpulse.webp",
    caption:
      "Point-forecast skill figure generated from committed retrospective study results across NASDAQ-100 and S&P 500.",
    gallery: [
      {
        id: "mp-gal-skill",
        src: "/images/research/marketpulse.webp",
        alt: "MarketPulse point-forecast skill across horizons and datasets",
        caption: "Point-forecast skill relative to zero return across 1-, 5-, and 20-session horizons.",
        aspect: "16/10",
        fit: "contain",
      },
      {
        id: "mp-gal-baseline",
        src: "/images/research/marketpulse-baseline.webp",
        alt: "MarketPulse paired-loss baseline comparison figure",
        caption: "Paired-loss baseline effects with dependence-aware intervals and multiple-testing adjustment.",
        aspect: "16/10",
        fit: "contain",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Yug-More/MarketPulse", kind: "github" },
    ],
    role: contributions["marketpulse"].detail,
    stack: "Python · Pandas · scikit-learn · PyTorch (LSTM) · Walk-Forward Evaluation",
    problem:
      "Complex neural and ensemble forecasters frequently appear strong in ad-hoc splits while failing to generalize once leakage, serial dependence, and multiple comparisons are controlled. MarketPulse evaluates whether complexity earns its place against simple baselines.",
    implementation: [
      "Originated in CS 171 machine learning coursework (October 2025) and grew into a reproducible evaluation study over stored NASDAQ-100 and S&P 500 closing-price index histories.",
      "Predicts forward log-returns at 1-, 5-, and 20-trading-session horizons using causal features and purged expanding-window folds that separate training, validation, and test blocks.",
      "Compares five procedures at matched test origins: zero return, embargoed training-target mean, standardized linear regression, random forest, and a CPU-trained PyTorch LSTM with early stopping—producing 355,320 saved out-of-sample forecasts across 282 folds (these are repeated chronological fold evaluations, not 355,320 independent trials).",
      "Applies dependence-aware HAC / moving-block paired-loss intervals and Holm multiple-testing correction across the expanded 30-comparison family.",
    ],
    results: [
      "Random forest achieves the lowest native pooled RMSE in three of six index/horizon cells, while a simple baseline ranks first in the other three; the LSTM records the highest pooled RMSE in all six cells.",
      "No learned model gain over a simple baseline survives the expanded 30-comparison Holm correction—highlighting why negative findings matter when evaluating noisy financial series.",
      "The meaningful outcome is a disciplined empirical boundary on model complexity under these conditions, never a claim of profitable trading or market timing.",
    ],
    limitations: [
      "Retrospective study on closing-price index histories rather than total-return series; original acquisition timestamps and licensing provenance for early series are incomplete.",
      "Because both index histories were explored throughout the project, chronological walk-forward folds do not constitute a permanently unseen prospective holdout.",
      "Original execution environment logs are missing for 210 recovered early folds; manuscript is independent coursework/research, not peer-reviewed.",
    ],
    futureDirections: [
      "Pre-registered prospective evaluation on newly accrued out-of-sample trading sessions with complete data-acquisition provenance.",
      "Extending interval calibration diagnostics across volatility regimes.",
    ],
    nodes: [
      { title: "01 · Stored index closes", description: "Validate NASDAQ-100 and S&P 500 histories while documenting provenance limits." },
      { title: "02 · Causal features", description: "Build 1-, 5-, and 20-session log-return targets without future-feature leakage." },
      { title: "03 · Purged folds", description: "Expanding training windows purge labels overlapping later validation and test blocks." },
      { title: "04 · Five procedures", description: "Compare two simple baselines against linear regression, random forest, and PyTorch LSTM." },
      { title: "05 · Saved forecasts", description: "Preserve 355,320 out-of-sample forecast records across 282 chronological folds." },
      { title: "06 · Statistical audit", description: "Dependence-aware paired inference, Holm correction, and calibration diagnostics qualify conclusions." },
    ],
    sources: [
      { path: "docs/WALKFORWARD_METHODOLOGY.md", label: "Walk-forward methodology", claim: "Targets, folds, shared origins, and purging" },
      { path: "docs/FINAL_RESEARCH_RESULTS.md", label: "Final research findings", claim: "Forecast scale and corrected model comparisons" },
      { path: "docs/STATISTICAL_RELIABILITY.md", label: "Statistical reliability", claim: "Dependence-aware tests and comparison families" },
      { path: "paper/tables/native_metrics.csv", label: "Native model metrics", claim: "Committed numerical evidence underlying figures" },
      { path: "data/README.md", label: "Data provenance", claim: "Dataset scope and acquisition limitations" },
    ],
  },
];

export function sourceUrl(project: Project, path: string) {
  const kind = path.split("/").at(-1)?.includes(".") ? "blob" : "tree";
  return `https://github.com/Yug-More/${project.repo}/${kind}/${project.revision}/${path}`;
}
