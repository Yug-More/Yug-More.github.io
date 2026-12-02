"use client";

import { useEffect, useState } from "react";
import type { MediaAsset } from "@/lib/portfolio-data";
import { ChevronLeftIcon, ChevronRightIcon } from "../layout/Icons";

export function MediaGallery({
  images,
  initialIndex = 0,
}: {
  images: MediaAsset[];
  initialIndex?: number;
}) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (images.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  if (!images.length) return null;
  const safeIndex = index < images.length ? index : 0;
  const active = images[safeIndex] ?? images[0];

  return (
    <div className="modal-gallery-stage">
      <img src={active.src} alt={active.alt} />
      <p className="modal-gallery-caption">{active.caption}</p>

      {images.length > 1 && (
        <div className="modal-gallery-thumbs">
          <div className="thumb-strip" role="group" aria-label="Image selector">
            {images.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="thumb-btn"
                aria-pressed={idx === safeIndex}
                aria-label={`View image ${idx + 1} of ${images.length}`}
                onClick={() => setIndex(idx)}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "0.45rem", alignItems: "center" }}>
            <span style={{ fontSize: "0.78rem", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
              {safeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              className="timeline-nav-btn"
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              aria-label="Previous image"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="timeline-nav-btn"
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              aria-label="Next image"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
