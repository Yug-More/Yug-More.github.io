"use client";

import { useState } from "react";
import type { VideoEmbed } from "@/lib/portfolio-data";
import { PlayIcon } from "../layout/Icons";

export function ClickToLoadVideo({
  video,
  compact = false,
}: {
  video: VideoEmbed;
  compact?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="video-card">
      <div className="video-stage">
        {loaded ? (
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-poster-btn"
            onClick={() => setLoaded(true)}
            aria-label={`Load video preview: ${video.title}`}
          >
            <img src={video.thumbnail} alt={video.alt} loading="lazy" />
            <span className="video-play-badge">
              <PlayIcon />
              <span>Load video preview</span>
            </span>
          </button>
        )}
      </div>
      <div className="video-caption-bar">
        <h3>{video.title}</h3>
        {!compact && <p>{video.subtitle}</p>}
        {video.note && <p>{video.note}</p>}
        <div className="video-caption-actions">
          {loaded && (
            <button
              type="button"
              className="quiet-button"
              onClick={() => setLoaded(false)}
            >
              Reset preview
            </button>
          )}
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Open video in new tab ↗
          </a>
        </div>
        {loaded && (
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.45rem" }}>
            If the embedded frame is blocked by browser privacy or network settings, use &ldquo;Open video in new tab&rdquo; above.
          </p>
        )}
      </div>
    </div>
  );
}
