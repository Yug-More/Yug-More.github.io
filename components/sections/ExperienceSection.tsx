import { experiences, leadershipRoles } from "@/lib/portfolio-data";

export function ExperienceSection() {
  const ll = experiences.find((e) => e.id === "ll-products")!;
  const prabha = experiences.find((e) => e.id === "prabha-engineering")!;

  return (
    <section id="experience" className="band" aria-labelledby="experience-heading">
      <div className="wrap">
        <div className="band-header">
          <div className="band-header-copy">
            <p className="eyebrow">Experience &amp; Leadership</p>
            <h2 id="experience-heading" className="band-title">
              Enterprise operations, engineering internships, and campus leadership.
            </h2>
            <p className="band-intro">
              Practical delivery across enterprise quality/ERP migration, data analytics pipelines, and peer instruction at San José State University.
            </p>
          </div>
        </div>

        <div className="experience-stack">
          <article className="exp-card exp-card-featured">
            <div>
              <div className="exp-meta">
                <span>{ll.dates}</span>
                <span>·</span>
                <span>{ll.location}</span>
              </div>
              <h3>{ll.role}</h3>
              <p className="exp-org">{ll.company}</p>
              <p style={{ margin: 0, color: "var(--ink-soft)" }}>{ll.summary}</p>
              <ul>
                {ll.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {ll.workflowSteps && (
                <details className="enterprise-workflow" style={{ marginTop: "1.15rem" }}>
                  <summary>Workflow breakdown: Label migration &amp; quality UAT validation</summary>
                  <ol style={{ margin: "0.65rem 0 0", paddingLeft: "1.2rem", color: "var(--ink-soft)" }}>
                    {ll.workflowSteps.map((ws) => (
                      <li key={ws.step}>
                        <strong>{ws.step}:</strong> {ws.detail}
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              <ul className="chips-row">
                {ll.stack.map((s) => (
                  <li key={s} className="pill pill-outline">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {ll.photos && ll.photos.length > 0 && (
              <div className="exp-photo-stack">
                {ll.photos.map((photo) => (
                  <figure key={photo.id} style={{ margin: 0 }}>
                    <div className="exp-photo-frame" style={{ aspectRatio: photo.aspect.replace("/", " / ") }}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        style={{ objectPosition: photo.objectPosition }}
                        loading="lazy"
                      />
                    </div>
                    <figcaption style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "var(--muted)" }}>
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </article>

          <article className="exp-card">
            <div className="exp-meta">
              <span>{prabha.dates}</span>
              <span>·</span>
              <span>{prabha.location}</span>
              <span className="pill pill-outline">Scenario models labeled as projections</span>
            </div>
            <h3>{prabha.role}</h3>
            <p className="exp-org">{prabha.company}</p>
            <p style={{ margin: 0, color: "var(--ink-soft)" }}>{prabha.summary}</p>
            <ul>
              {prabha.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <ul className="chips-row">
              {prabha.stack.map((s) => (
                <li key={s} className="pill pill-outline">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="leadership-grid" aria-label="Campus leadership roles">
          {leadershipRoles.map((role) => (
            <article key={role.id} className="leadership-card">
              <h3>{role.role}</h3>
              <p className="leadership-card-meta">
                {role.organization} · {role.dates}
              </p>
              <p>{role.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
