import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ResearchExplorer } from "@/components/interactive/ResearchExplorer";
import { teachingData, teachingDemoVideo, leadershipRoles } from "@/lib/portfolio-data";
import { ClickToLoadVideo } from "@/components/interactive/ClickToLoadVideo";

export const metadata: Metadata = {
  title: "Background, Teaching & Research Connections — Yug More",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <Nav current="/about/" />
      <main id="content" className="wrap case">
        <Link className="text-link" href="/">
          ← Back to portfolio
        </Link>

        <header className="case-header">
          <p className="eyebrow">Background</p>
          <h1>Teaching, engineering &amp; research connections.</h1>
          <p className="lede">
            Detailed academic background, instructional mentorship at San José State University, and how research threads connect across projects.
          </p>
        </header>

        <section className="case-section" id="teaching">
          <h2>{teachingData.title}</h2>
          <p>{teachingData.intro}</p>
          <ol className="course-ladder" aria-label="Course sequence">
            {teachingData.courseProgression.map((c) => (
              <li key={c.course}>
                <strong>{c.period}</strong>
                <span>{c.course}</span>
                <small>{c.theme}</small>
              </li>
            ))}
          </ol>
          <ClickToLoadVideo video={teachingDemoVideo} />
        </section>

        <section className="case-section">
          <h2>Campus Leadership</h2>
          <div className="leadership-grid" style={{ marginTop: "1rem" }}>
            {leadershipRoles.map((r) => (
              <article key={r.id} className="leadership-card">
                <h3>{r.role}</h3>
                <p className="leadership-card-meta">
                  {r.organization} · {r.dates}
                </p>
                <p>{r.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <h2>Research &amp; Engineering Connections</h2>
          <ResearchExplorer />
        </section>
      </main>
      <Footer />
    </>
  );
}
