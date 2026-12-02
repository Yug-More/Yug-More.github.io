"use client";

import { useState } from "react";
import Link from "next/link";
import {
  hackathonEvents,
  awards,
  type HackathonEvent,
} from "@/lib/portfolio-data";
import { DetailModal } from "../modals/DetailModal";
import { MediaGallery } from "../modals/MediaGallery";
import { ClickToLoadVideo } from "../interactive/ClickToLoadVideo";

export function HackathonsSection() {
  const [selected, setSelected] = useState<HackathonEvent | null>(null);

  return (
    <section id="achievements" className="band" aria-labelledby="achievements-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Hackathons &amp; Achievements</p>
            <h2 id="achievements-heading" className="band-title">
              Built, demoed, and recognized across Bay Area hackathons.
            </h2>
            <p className="band-intro">
              Verified event appearances, stage demos, and awards across agentic workspaces, workplace safety vision, workflow orchestration, and university honors. Select any event to open its photo gallery and project record.
            </p>
          </div>
        </div>

        <div className="card-grid-3">
          {hackathonEvents.map((ev) => (
            <article key={ev.id} className="event-card">
              <div className={`media-4x3 ${ev.cover.fit === "contain" ? "is-contain" : ""}`}>
                <img
                  src={ev.cover.src}
                  alt={ev.cover.alt}
                  style={{ objectPosition: ev.cover.objectPosition ?? "center center" }}
                  loading="lazy"
                />
              </div>

              <div className="event-card-body">
                <div className="event-card-top">
                  <span className="pill">{ev.awardSummary}</span>
                  <span className="event-date">{ev.date}</span>
                </div>

                <h3>{ev.name}</h3>
                <p className="event-card-summary">{ev.shortDescription}</p>

                <div className="event-card-actions">
                  <button
                    type="button"
                    className="quiet-button"
                    onClick={() => setSelected(ev)}
                  >
                    View details {ev.gallery.length > 1 ? `(${ev.gallery.length} photos)` : "+"}
                  </button>

                  {ev.projectSlug && ev.projectName && (
                    <Link href={`/projects/${ev.projectSlug}/`} className="inline-link">
                      {ev.projectName} →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="awards-strip" aria-label="Additional awards and academic honors">
          {awards.map((aw) => (
            <article key={aw.id} className="award-mini">
              <span className="award-mini-place">
                {aw.placement}
                {aw.prize ? ` · ${aw.prize}` : ""}
              </span>
              <h3>{aw.title}</h3>
              <p>
                {aw.projectName} · {aw.date}
              </p>
            </article>
          ))}
          <article className="award-mini">
            <span className="award-mini-place">University Honors</span>
            <h3>President’s Scholar &amp; Dean’s Scholar</h3>
            <p>San José State University · Computer Science · Green Star Award</p>
          </article>
          <article className="award-mini">
            <span className="award-mini-place">Finalist</span>
            <h3>SJSU SpartUp Incubator</h3>
            <p>Student entrepreneurship program · Spring 2026</p>
          </article>
        </div>
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
        subtitle={selected ? [selected.date, selected.location].filter(Boolean).join(" · ") : undefined}
      >
        {selected && (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="pill">{selected.awardSummary}</span>
              {selected.projectName && (
                <span className="pill pill-outline">Project: {selected.projectName}</span>
              )}
            </div>

            <MediaGallery key={selected.id} images={selected.gallery} />

            {selected.videos?.map((v) => (
              <ClickToLoadVideo key={v.id} video={v} compact />
            ))}

            {selected.whatWeBuilt && (
              <div className="modal-section">
                <h4>What We Built</h4>
                <p>{selected.whatWeBuilt}</p>
              </div>
            )}

            {(selected.myContributions || selected.verificationNote) && (
              <div className="modal-section">
                {selected.myContributions && (
                  <>
                    <h4>My Contributions</h4>
                    <p>{selected.myContributions}</p>
                  </>
                )}
                {selected.verificationNote && (
                  <p style={{ marginTop: "0.45rem", fontSize: "0.84rem", color: "var(--muted)" }}>
                    Verification note: {selected.verificationNote}
                  </p>
                )}
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              {selected.projectSlug && selected.projectName && (
                <Link
                  href={`/projects/${selected.projectSlug}/`}
                  className="btn btn-primary"
                  onClick={() => setSelected(null)}
                >
                  Inspect {selected.projectName} project →
                </Link>
              )}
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
