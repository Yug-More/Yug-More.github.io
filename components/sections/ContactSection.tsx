"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="band" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-box">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading">Open to software engineering &amp; AI systems roles.</h2>
            <p>
              Reach out directly for engineering internships, research collaborations, or technical questions about any project in this portfolio.
            </p>
            <p
              style={{
                marginTop: "0.65rem",
                fontFamily: "var(--font-mono)",
                fontSize: "0.88rem",
                color: "var(--accent-ink)",
              }}
            >
              {site.email}
            </p>
          </div>

          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${site.email}`}>
              Send email
            </a>
            <button type="button" className="btn btn-secondary" onClick={copyEmail}>
              {copied ? "Email copied ✓" : "Copy email"}
            </button>
            <a
              className="btn btn-secondary"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="btn btn-secondary"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <Link className="btn btn-ghost" href="/resume/">
              Resume →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
