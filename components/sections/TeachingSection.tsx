import Link from "next/link";
import { teachingData, teachingDemoVideo } from "@/lib/portfolio-data";
import { ClickToLoadVideo } from "../interactive/ClickToLoadVideo";

export function TeachingSection() {
  return (
    <section id="teaching" className="band band-alt" aria-labelledby="teaching-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">{teachingData.eyebrow}</p>
            <h2 id="teaching-heading" className="band-title">
              {teachingData.title}
            </h2>
            <p className="band-intro">{teachingData.intro}</p>
          </div>
          <Link href="/about/#teaching" className="btn btn-secondary">
            Full teaching notes →
          </Link>
        </div>

        <div className="teaching-layout">
          <div>
            <ol className="course-ladder" aria-label="Supported CS course sequence">
              {teachingData.courseProgression.map((course) => (
                <li key={course.course}>
                  <strong>{course.period}</strong>
                  <span>{course.course}</span>
                  <small>{course.theme}</small>
                </li>
              ))}
            </ol>

            <div className="teaching-pillars">
              {teachingData.roles.map((r) => (
                <article key={r.id} className="teaching-pillar">
                  <h3>
                    {r.role} · {r.courseOrProgram}
                  </h3>
                  <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: "0.2rem" }}>
                    {r.dates}
                  </p>
                  <p>{r.summary}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <ClickToLoadVideo video={teachingDemoVideo} />
            <p
              style={{
                marginTop: "0.95rem",
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                padding: "0.9rem 1rem",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
              }}
            >
              {teachingData.philosophy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
