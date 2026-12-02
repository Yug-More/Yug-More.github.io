"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { hackathonEvents, milestones, type TimelineMilestone } from "@/lib/portfolio-data";
import { ChevronLeftIcon, ChevronRightIcon } from "../layout/Icons";
import { DetailModal } from "../modals/DetailModal";
import { MediaGallery } from "../modals/MediaGallery";

export function JourneyTimeline() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<TimelineMilestone | null>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const updateScrollState = () => {
    const el = viewportRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const pct = maxScroll > 0 ? (el.scrollLeft / maxScroll) * 100 : 100;
    setProgress(Math.min(100, Math.max(0, pct)));
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft < maxScroll - 12);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const scrollByStep = (direction: -1 | 1) => {
    const el = viewportRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const selectedEvent = selected?.eventId
    ? hackathonEvents.find((ev) => ev.id === selected.eventId)
    : undefined;

  return (
    <section id="journey" className="band band-alt" aria-labelledby="journey-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Journey</p>
            <h2 id="journey-heading" className="band-title">
              From early engineering to AI systems research.
            </h2>
            <p className="band-intro">
              An interactive chronological track across coursework, teaching, internships, hackathons, and research. Select any milestone for verified details and links.
            </p>
          </div>

          <div className="timeline-controls" aria-label="Timeline navigation">
            <button
              type="button"
              className="timeline-nav-btn"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Previous milestones"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="timeline-nav-btn"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Next milestones"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        {/* Desktop horizontal alternating timeline */}
        <div
          ref={viewportRef}
          className={`timeline-viewport ${dragging ? "is-dragging" : ""}`}
          onScroll={updateScrollState}
          onMouseDown={(e) => {
            const el = viewportRef.current;
            if (!el) return;
            dragState.current = {
              active: true,
              startX: e.pageX,
              scrollLeft: el.scrollLeft,
              moved: false,
            };
            setDragging(true);
          }}
          onMouseMove={(e) => {
            const el = viewportRef.current;
            if (!el || !dragState.current.active) return;
            const dx = e.pageX - dragState.current.startX;
            if (Math.abs(dx) > 5) dragState.current.moved = true;
            el.scrollLeft = dragState.current.scrollLeft - dx;
          }}
          onMouseUp={() => {
            dragState.current.active = false;
            setDragging(false);
          }}
          onMouseLeave={() => {
            dragState.current.active = false;
            setDragging(false);
          }}
          role="region"
          aria-label="Chronological journey timeline"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollByStep(1);
            if (e.key === "ArrowLeft") scrollByStep(-1);
          }}
        >
          <div className="timeline-track">
            {milestones.map((item, idx) => {
              const isTop = idx % 2 === 0;
              return (
                <div key={item.id} className={`timeline-slot ${isTop ? "is-top" : "is-bottom"}`}>
                  <div className="timeline-node-row" aria-hidden="true">
                    <span className="timeline-node-dot">{item.orgCode}</span>
                  </div>

                  <button
                    type="button"
                    className="timeline-card"
                    onClick={() => {
                      if (dragState.current.moved) {
                        dragState.current.moved = false;
                        return;
                      }
                      setSelected(item);
                    }}
                  >
                    <span className="timeline-card-date">{item.date}</span>
                    <span className="timeline-card-title">{item.title}</span>
                    <span className="timeline-card-org">{item.organization}</span>
                    <p className="timeline-card-summary">{item.shortSummary}</p>
                    <span className="timeline-card-cta">Inspect milestone +</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="timeline-progress-bar" aria-hidden="true">
          <div className="timeline-progress-fill" style={{ width: `${Math.max(12, progress)}%` }} />
        </div>

        {/* Mobile vertical connected timeline */}
        <div className="timeline-mobile-list">
          {milestones.map((item) => (
            <div key={item.id} className="timeline-mobile-item">
              <button
                type="button"
                className="timeline-card"
                onClick={() => setSelected(item)}
              >
                <span className="timeline-card-date">
                  {item.date} · {item.orgCode}
                </span>
                <span className="timeline-card-title">{item.title}</span>
                <span className="timeline-card-org">{item.organization}</span>
                <p className="timeline-card-summary">{item.shortSummary}</p>
                <span className="timeline-card-cta">Inspect milestone +</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.date} · ${selected.organization}` : undefined}
      >
        {selected && (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="pill">{selected.category}</span>
              <span className="pill pill-outline">{selected.organization}</span>
            </div>

            {selectedEvent && selectedEvent.gallery.length > 0 && (
              <MediaGallery key={selectedEvent.id} images={selectedEvent.gallery} />
            )}

            <div className="modal-section">
              <h4>Context &amp; Scope</h4>
              <ul>
                {selected.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            {selected.technologies && selected.technologies.length > 0 && (
              <ul className="chips-row" style={{ marginTop: 0 }}>
                {selected.technologies.map((t) => (
                  <li key={t} className="pill pill-outline">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              {selected.projectSlug && (
                <Link
                  href={`/projects/${selected.projectSlug}/`}
                  className="btn btn-primary"
                  onClick={() => setSelected(null)}
                >
                  Open full project page →
                </Link>
              )}
              {selected.link && (
                <Link
                  href={selected.link.href}
                  className="btn btn-secondary"
                  onClick={() => setSelected(null)}
                >
                  {selected.link.label} →
                </Link>
              )}
            </div>
          </>
        )}
      </DetailModal>
    </section>
  );
}
