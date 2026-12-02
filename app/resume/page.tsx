import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume — Yug More",
  description: "Engineering, research, and teaching experience of Yug Amol More.",
  alternates: { canonical: "/resume/" },
};

export default function Resume() {
  return (
    <>
      <Nav current="/resume/" />
      <main className="wrap resume" id="content">
        <Link className="text-link print-hide" href="/">
          ← Back to portfolio
        </Link>

        <header style={{ marginTop: "1rem" }}>
          <p className="eyebrow">Resume</p>
          <h1>Yug Amol More</h1>
          <p style={{ color: "var(--ink-soft)" }}>
            B.S. Computer Science · Software Engineering · AI Systems &amp; Provenance
          </p>
          <p style={{ fontSize: "0.95rem" }}>
            <a href={`mailto:${site.email}`} className="inline-link">
              {site.email}
            </a>{" "}
            ·{" "}
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-link">
              GitHub
            </a>{" "}
            ·{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
              LinkedIn
            </a>
          </p>
        </header>

        <section>
          <h2>Education</h2>
          <h3>San José State University</h3>
          <p>
            B.S. Computer Science · Expected May 2027
            <br />
            President’s Scholar · Dean’s Scholar
          </p>
        </section>

        <section>
          <h2>Engineering Experience</h2>
          <h3>IT Intern · L&amp;L Products</h3>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>May 26 – August 12, 2026 · Romeo, Michigan</p>
          <ul>
            <li>Enterprise software and manufacturing-floor support across SAP label migration, data mapping, and user acceptance testing.</li>
            <li>Oracle collection plans, SQL validation checks, and Postman REST API verification for production workflows.</li>
          </ul>

          <h3 style={{ marginTop: "1.1rem" }}>Data Analytics Intern · Prabha Engineering</h3>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>June – August 2025 · Pune, India</p>
          <ul>
            <li>Built Python and Pandas pipelines for cleaning and structuring financial datasets into management dashboards.</li>
            <li>Supported scenario modeling for engineering leadership (with projected cycle-time and savings estimates noted as internal models).</li>
          </ul>
        </section>

        <section>
          <h2>Selected Systems &amp; Research</h2>
          <p>
            <Link href="/projects/parallel/" className="inline-link">
              <strong>Parallel</strong>
            </Link>{" "}
            — Shared project workspace uniting lexical retrieval, persistent memory, and owner-approved bounded agents (React, FastAPI, SQLAlchemy). Official Grand Winner at TRAE Friends @ Silicon Valley (Dec 2025); 2nd Place ($5,000) at Scoop AI Hackathon (Nov 2025); two track awards at Continual Learning Hackathon (Feb 2026).
          </p>
          <p>
            <Link href="/projects/safetylens/" className="inline-link">
              <strong>SafetyLens</strong>
            </Link>{" "}
            — Workplace safety review workflow combining pose-tracking evidence, cited SOP retrieval, and human-approved simulated response (Next.js, FastAPI, MediaPipe, OpenCV). 1st Place at The Executable World (Sep 2026).
          </p>
          <p>
            <Link href="/projects/memoryfence/" className="inline-link">
              <strong>MemoryFence</strong>
            </Link>{" "}
            — Independent research (started May 2026; not peer reviewed) investigating provenance gaps, cascading deletion, and selective reconstruction in persistent AI agent memory.
          </p>
          <p>
            <Link href="/projects/marketpulse/" className="inline-link">
              <strong>MarketPulse</strong>
            </Link>{" "}
            — Empirical ML walk-forward evaluation across NASDAQ-100 and S&amp;P 500 closing-price histories with dependence-aware statistical comparisons.
          </p>
          <p>
            <Link href="/projects/advisrai/" className="inline-link">
              <strong>AdvisrAI</strong>
            </Link>{" "}
            &amp;{" "}
            <Link href="/projects/orq/" className="inline-link">
              <strong>Orq</strong>
            </Link>{" "}
            — IBM Watson Orchestrate advising assistant (SJSU × IBM) and voice/MCP workflow router (Llama Lounge Hackathon at Snowflake &amp; SVBC 2026).
          </p>
        </section>

        <section>
          <h2>Teaching &amp; Leadership</h2>
          <p>
            <strong>Head Computer Science Tutor · SJSU CSSL</strong> (August 2026 – Present; CS Tutor Jan – May 2026)
          </p>
          <p>
            <strong>Undergraduate Teaching Assistant · SJSU</strong> (Python CS 46A Jan 2024 – Present · Java CS 46B Fall 2025 · Machine Learning CS 171 Spring 2026)
          </p>
          <p>
            SpartUp Incubator Certificate of Completion (Mar 2026) · Peer Connections Mentor · Resident Advisor (Jul 2024 – May 2026) · Lead Organizer, Cyber Hacks 2025
          </p>
        </section>

        <section>
          <h2>Technical Skills</h2>
          <p>
            Python · Java · TypeScript · JavaScript · SQL · React · Next.js · Vite · FastAPI · SQLAlchemy · PostgreSQL · SQLite · Pandas · scikit-learn · PyTorch · OpenCV · MediaPipe · Git · Docker · pytest
          </p>
        </section>

        <p className="method-note print-hide">
          Use your browser’s print dialog to save a clean PDF copy of this resume.
        </p>
      </main>
      <Footer />
    </>
  );
}
