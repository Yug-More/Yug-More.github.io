"use client";

import { useState } from "react";
import { beyondItems, type BeyondItem } from "@/lib/portfolio-data";
import { DetailModal } from "../modals/DetailModal";
import { MediaGallery } from "../modals/MediaGallery";

export function BeyondSection() {
  const [selected, setSelected] = useState<BeyondItem | null>(null);

  return (
    <section id="beyond" className="band band-alt" aria-labelledby="beyond-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Beyond the Classroom</p>
            <h2 id="beyond-heading" className="band-title">
              Venture incubation, industry visits, and security hackathons.
            </h2>
            <p className="band-intro">
              Photos and concise context separating incubator finalist recognition, ecosystem visits, and competitions—never conflating campus visits with employment or accelerator acceptance.
            </p>
          </div>
        </div>

        <div className="beyond-grid">
          {beyondItems.map((item) => (
            <article key={item.id} className="beyond-card">
              {item.splitCover && item.gallery && item.gallery.length >= 2 ? (
                <div className="media-4x3 media-split">
                  {item.gallery.slice(0, 2).map((g) => (
                    <img
                      key={g.id}
                      src={g.src}
                      alt={g.alt}
                      style={{ objectPosition: g.objectPosition ?? "center center" }}
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : item.photo ? (
                <div className={`media-4x3 ${item.containCover ? "is-contain" : ""}`}>
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    style={{
                      objectPosition: item.photo.objectPosition ?? "center center",
                    }}
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="beyond-typographic-banner">
                  <span className="mono-tag">{item.category}</span>
                  <h4>{item.title}</h4>
                  <span style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
                    {item.date} · Engagement record
                  </span>
                </div>
              )}

              <div className="beyond-card-body">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
                  <span className="pill">{item.category}</span>
                  <span className="event-date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div style={{ marginTop: "auto", paddingTop: "0.65rem" }}>
                  <button
                    type="button"
                    className="quiet-button"
                    onClick={() => setSelected(item)}
                  >
                    {item.gallery && item.gallery.length > 1 ? `View photos & context (${item.gallery.length}) +` : item.photo ? "View photo & context +" : "Read context +"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.category} · ${selected.date}` : undefined}
      >
        {selected && (
          <>
            {(selected.gallery ?? (selected.photo ? [selected.photo] : [])).length > 0 && (
              <MediaGallery
                key={selected.id}
                images={selected.gallery ?? (selected.photo ? [selected.photo] : [])}
              />
            )}
            <div className="modal-section">
              <h4>Context &amp; Scope</h4>
              <ul>
                {selected.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            {selected.links && selected.links.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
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
            )}
          </>
        )}
      </DetailModal>
    </section>
  );
}
