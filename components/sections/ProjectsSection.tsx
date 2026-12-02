"use client";

import { useState } from "react";
import Link from "next/link";
import { projects as primaryProjects, sourceUrl, type Project } from "@/lib/projects";
import {
  secondaryProjects,
  additionalProjectArchive,
  type SecondaryProject,
  type MediaAsset,
  type VideoEmbed,
  type ExternalLink,
} from "@/lib/portfolio-data";
import { DetailModal } from "../modals/DetailModal";
import { MediaGallery } from "../modals/MediaGallery";
import { ClickToLoadVideo } from "../interactive/ClickToLoadVideo";
import { FlowWalkthrough } from "../interactive/FlowWalkthrough";

type UnifiedProjectCard = {
  slug: string;
  name: string;
  category: string;
  filterKey: "agents" | "fullstack" | "vision-ui";
  status: string;
  tagline: string;
  coverSrc: string;
  coverAlt: string;
  coverFit: "contain" | "cover";
  stack: string;
  role: string;
  summary: string;
  highlights: string[];
  limitations: string[];
  recognition?: string;
  gallery: MediaAsset[];
  videos: VideoEmbed[];
  links: ExternalLink[];
  fullProject?: Project;
};

const filterOptions: { id: "all" | "agents" | "fullstack" | "vision-ui"; label: string }[] = [
  { id: "all", label: "All selected work" },
  { id: "agents", label: "AI Agents & Orchestration" },
  { id: "vision-ui", label: "Computer Vision & UI" },
  { id: "fullstack", label: "Full-Stack Platforms" },
];

function buildUnifiedProjects(): UnifiedProjectCard[] {
  const parallel = primaryProjects.find((p) => p.slug === "parallel")!;
  const safetylens = primaryProjects.find((p) => p.slug === "safetylens")!;

  const mapPrimary = (p: Project, filterKey: "agents" | "vision-ui"): UnifiedProjectCard => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    filterKey,
    status: p.status,
    tagline: p.tagline,
    coverSrc: p.image,
    coverAlt: `${p.name} application interface`,
    coverFit: "contain",
    stack: p.stack,
    role: p.role,
    summary: p.problem,
    highlights: [...p.implementation.slice(0, 2), ...p.results],
    limitations: p.limitations,
    recognition: p.recognition,
    gallery: p.gallery,
    videos: p.videos ?? [],
    links: p.links,
    fullProject: p,
  });

  const mapSecondary = (
    sp: SecondaryProject,
    filterKey: "agents" | "fullstack" | "vision-ui"
  ): UnifiedProjectCard => ({
    slug: sp.slug,
    name: sp.name,
    category: sp.category,
    filterKey,
    status: sp.status,
    tagline: sp.tagline,
    coverSrc: sp.cover.src,
    coverAlt: sp.cover.alt,
    coverFit: sp.cover.fit ?? "contain",
    stack: sp.stack.join(" · "),
    role: sp.myContributions,
    summary: sp.summary,
    highlights: [...sp.implementation, ...sp.results],
    limitations: sp.limitations,
    recognition: sp.recognition,
    gallery: sp.gallery,
    videos: sp.videos ?? [],
    links: sp.links,
  });

  const pixelsense = secondaryProjects.find((s) => s.slug === "pixelsense")!;
  const campusfit = secondaryProjects.find((s) => s.slug === "campusfit")!;
  const advisrai = secondaryProjects.find((s) => s.slug === "advisrai")!;
  const orq = secondaryProjects.find((s) => s.slug === "orq")!;

  return [
    mapPrimary(parallel, "agents"),
    mapPrimary(safetylens, "vision-ui"),
    mapSecondary(pixelsense, "vision-ui"),
    mapSecondary(campusfit, "fullstack"),
    mapSecondary(advisrai, "agents"),
    mapSecondary(orq, "agents"),
  ];
}

export function ProjectsSection() {
  const allProjects = buildUnifiedProjects();
  const [filter, setFilter] = useState<"all" | "agents" | "fullstack" | "vision-ui">("all");
  const [selected, setSelected] = useState<UnifiedProjectCard | null>(null);

  const visible =
    filter === "all" ? allProjects : allProjects.filter((p) => p.filterKey === filter);

  return (
    <section id="projects" className="band" aria-labelledby="projects-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Selected Projects</p>
            <h2 id="projects-heading" className="band-title">
              Systems built for clarity, verification, and control.
            </h2>
            <p className="band-intro">
              Each project card opens an inspection modal with verified UI captures, architecture details, and demo videos, plus dedicated case-study routes.
            </p>
          </div>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={filter === opt.id}
              onClick={() => setFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="card-grid-3">
          {visible.map((item) => (
            <article key={item.slug} className="project-tile">
              <button
                type="button"
                className="project-tile-trigger"
                onClick={() => setSelected(item)}
              >
                <div
                  className={`media-16x10 ${
                    item.coverFit === "contain" ? "media-fit-contain" : "media-fit-cover"
                  }`}
                >
                  <img src={item.coverSrc} alt={item.coverAlt} loading="lazy" />
                </div>

                <div className="project-tile-body">
                  <div className="project-tile-meta">
                    <span>{item.category}</span>
                  </div>
                  <h3 className="project-tile-title">{item.name}</h3>
                  <p className="project-tile-summary">{item.tagline}</p>
                  <div className="project-tile-footer">
                    <span className="pill">{item.status}</span>
                    <span>View project +</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="archive-note">
          <div>
            <strong>Additional shipped build:</strong>{" "}
            {additionalProjectArchive.map((item) => (
              <span key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  {item.name}
                </a>{" "}
                ({item.status}) — {item.summary}
              </span>
            ))}
          </div>
          <a
            href="https://github.com/Yug-More?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Browse all GitHub repositories ↗
          </a>
        </div>
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
        subtitle={selected ? `${selected.category} · ${selected.status}` : undefined}
      >
        {selected && (
          <>
            <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--ink)" }}>
              {selected.tagline}
            </p>

            {selected.recognition && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                <span className="pill">{selected.recognition}</span>
              </div>
            )}

            <MediaGallery key={selected.slug} images={selected.gallery} />

            {selected.videos.map((vid) => (
              <ClickToLoadVideo key={vid.id} video={vid} />
            ))}

            <div className="modal-section">
              <h4>Problem &amp; Context</h4>
              <p>{selected.summary}</p>
            </div>

            <div className="modal-section">
              <h4>Role &amp; Engineering Scope</h4>
              <p>{selected.role}</p>
              <p style={{ marginTop: "0.4rem", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
                Stack: {selected.stack}
              </p>
            </div>

            <div className="modal-section">
              <h4>Implemented Highlights &amp; Verified Outcomes</h4>
              <ul>
                {selected.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            {(selected.slug === "parallel" || selected.slug === "safetylens") && (
              <details className="case-lab">
                <summary>
                  Interactive workflow walkthrough ({selected.name})
                  <span>Inspect the implemented request-to-approval path step by step.</span>
                </summary>
                <FlowWalkthrough project={selected.slug} />
              </details>
            )}

            <div className="modal-section">
              <h4>Verification &amp; Scope Boundaries</h4>
              <ul>
                {selected.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>

            {selected.fullProject && (
              <div className="modal-section">
                <h4>Primary Repository Sources</h4>
                <ul className="contribution-sources">
                  {selected.fullProject.sources.slice(0, 4).map((src) => (
                    <li key={src.path}>
                      <a
                        href={sourceUrl(selected.fullProject!, src.path)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {src.label} ↗
                      </a>{" "}
                      — {src.claim}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <Link
                href={`/projects/${selected.slug}/`}
                className="btn btn-primary"
                onClick={() => setSelected(null)}
              >
                Open dedicated case page →
              </Link>
              {selected.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </>
        )}
      </DetailModal>
    </section>
  );
}
