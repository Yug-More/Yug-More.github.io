export const contributions: Record<
  string,
  { summary: string; detail: string; sources: { label: string; url: string }[] }
> = {
  parallel: {
    summary:
      "Full-stack lead: React interface, FastAPI backend, workspace permissions, retrieval, agent workflows, and approval execution.",
    detail:
      "Led full-stack development from the original interface to workspace authorization, database migrations, project-context retrieval, persistent agent runs, exact approvals, and regression testing. Built with Sean Aminov, Severin Spagnola, and Nayab Hossain; this describes Yug's work across the project's development, not sole authorship of the team's code.",
    sources: [
      { label: "Workspace authorization and migrations", url: "https://github.com/Yug-More/Parallel/commit/23cb2f6" },
      { label: "Retrieval, provenance and durable agents", url: "https://github.com/Yug-More/Parallel/commit/6ed6cc4" },
      { label: "Approved task execution and knowledge ingestion", url: "https://github.com/Yug-More/Parallel/commit/46dc870" },
      { label: "Browser regression tests", url: "https://github.com/Yug-More/Parallel/commit/976b625" },
    ],
  },
  memoryfence: {
    summary:
      "Research harness, provenance and deletion logic, model adapters, experiment protocols, and saved-evidence verification.",
    detail:
      "Started in May 2026 and built the Python memory-security harness separating recorded versus true provenance, seven deletion/reconstruction policies, authorization controls, model adapters, and deterministic verification runners across bounded studies, a 560-run deterministic benchmark, and local Qwen2.5 1.5B probes.",
    sources: [
      { label: "Provenance and deletion implementation", url: "https://github.com/Yug-More/memoryfence/commit/5ff3af7" },
      { label: "Experiment runner and metrics", url: "https://github.com/Yug-More/memoryfence/commit/562cebe" },
      { label: "Model adapter", url: "https://github.com/Yug-More/memoryfence/commit/1b2d137" },
      { label: "Later containment experiments", url: "https://github.com/Yug-More/memoryfence/commit/4a430fa" },
    ],
  },
  marketpulse: {
    summary:
      "NASDAQ course work, forecasting pipeline, walk-forward evaluation, statistical analysis, and reproducibility tools.",
    detail:
      "Contributed the original NASDAQ notebooks (CS 171, Oct 2025) and developed the later research package: causal forecasting, expanding-window evaluation, model comparisons, robustness and uncertainty analyses, evidence audits, and reproducible figures. Srihan Cheemangunta contributed the S&P dataset and initial S&P notebooks.",
    sources: [
      { label: "Forecasting pipeline", url: "https://github.com/Yug-More/MarketPulse/commit/5f7b909" },
      { label: "Walk-forward evaluation", url: "https://github.com/Yug-More/MarketPulse/commit/d30c40a" },
      { label: "Dependence-aware inference and calibration", url: "https://github.com/Yug-More/MarketPulse/commit/658ba15" },
      {
        label: "Contribution boundaries",
        url: "https://github.com/Yug-More/MarketPulse/blob/78a03168f751d6fe07a51728fb82c2f280401818/docs/FINAL_PROJECT_METRICS.md",
      },
    ],
  },
  safetylens: {
    summary:
      "Application backend, video ingestion, analysis, policy retrieval, approvals, audit reports, and frontend integration.",
    detail:
      "Owned backend/database architecture and shared application integration: uploaded-video processing, multimodal provider workflows, SOP retrieval and cited plans, human approvals, simulated action execution, audit/PDF reporting, and release validation. Sean Aminov owned the original pose detector; Abhinav GS owned demo-support material and rehearsal workflows.",
    sources: [
      { label: "Team work allocation", url: "https://github.com/Yug-More/SafetyLens/blob/3563fb6ad592c71d6bb1a123a596bac9f172c3fd/docs/team/TEAM_PLAN.md" },
      { label: "Durable CV ingestion", url: "https://github.com/Yug-More/SafetyLens/commit/53ce573" },
      { label: "Authenticated incident operations", url: "https://github.com/Yug-More/SafetyLens/commit/0a4b810" },
      { label: "System validation", url: "https://github.com/Yug-More/SafetyLens/commit/63d1d5b" },
    ],
  },
};
