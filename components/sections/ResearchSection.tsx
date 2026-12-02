"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, sourceUrl, type Project } from "@/lib/projects";
import { DetailModal } from "../modals/DetailModal";
import { MediaGallery } from "../modals/MediaGallery";
import { ProvenanceLab } from "../interactive/ProvenanceLab";
import { ResultsExplorer } from "./ResultsExplorer";

export function ResearchSection() {
  const researchItems = projects.filter((p) => p.kind === "research");
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="research" className="band band-alt" aria-labelledby="research-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Research</p>
            <h2 id="research-heading" className="band-title">
              Empirical inquiry into memory provenance and time-series baselines.
            </h2>
            <p className="band-intro">
              Independent and coursework-originated research evaluated with explicit protocols, saved experimental artifacts, and honest failure boundaries. Neither manuscript is peer-reviewed.
            </p>
          </div>
        </div>

        <div className="card-grid-2">
          {researchItems.map((item) => (
            <article key={item.slug} className="research-card">
              <div className="media-16x10 media-fit-contain">
                <img src={item.image} alt={`${item.name} research figure`} loading="lazy" />
              </div>

              <div className="research-card-body">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center" }}>
                  <span className="pill">{item.category}</span>
                  <span className="pill pill-warn">{item.status}</span>
                </div>

                <h3>{item.name}</h3>

                {item.researchQuestion && (
                  <blockquote className="research-question">
                    {item.researchQuestion}
                  </blockquote>
                )}

                <p className="research-card-summary">{item.results[0]}</p>

                <div className="research-card-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSelected(item)}
                  >
                    Inspect findings &amp; interactive lab
                  </button>
                  <Link href={`/projects/${item.slug}/`} className="btn btn-secondary">
                    Full study →
                  </Link>
                  <a
                    href={`https://github.com/Yug-More/${item.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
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
            {selected.researchQuestion && (
              <blockquote className="research-question">{selected.researchQuestion}</blockquote>
            )}

            <MediaGallery images={selected.gallery} />

            <div className="modal-section">
              <h4>Research Methodology</h4>
              <ul>
                {selected.implementation.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Observed Outcomes</h4>
              <ul>
                {selected.results.map((res) => (
                  <li key={res}>{res}</li>
                ))}
              </ul>
            </div>

            {selected.slug === "memoryfence" && (
              <details className="case-lab" open>
                <summary>
                  Interactive provenance &amp; deletion simulation
                  <span>Compare complete vs. incomplete lineage under deletion policies.</span>
                </summary>
                <ProvenanceLab />
              </details>
            )}

            {selected.slug === "marketpulse" && (
              <ResultsExplorer />
            )}

            <div className="modal-section">
              <h4>Methodological Boundaries</h4>
              <ul>
                {selected.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Evidence Files</h4>
              <ul className="contribution-sources">
                {selected.sources.map((src) => (
                  <li key={src.path}>
                    <a
                      href={sourceUrl(selected, src.path)}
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

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <Link
                href={`/projects/${selected.slug}/`}
                className="btn btn-primary"
                onClick={() => setSelected(null)}
              >
                Open full research case study →
              </Link>
              <a
                href={`https://github.com/Yug-More/${selected.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub Repository ↗
              </a>
            </div>
          </>
        )}
      </DetailModal>
    </section>
  );
}
