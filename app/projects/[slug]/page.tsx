import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CaseLab } from "@/components/interactive/CaseLab";
import { ClickToLoadVideo } from "@/components/interactive/ClickToLoadVideo";
import { ResultsExplorer } from "@/components/sections/ResultsExplorer";
import { MediaGallery } from "@/components/modals/MediaGallery";
import { contributions } from "@/lib/contributions";
import { projectBriefs } from "@/lib/project-briefs";
import { projects, sourceUrl } from "@/lib/projects";
import { secondaryProjects } from "@/lib/portfolio-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...projects.map(({ slug }) => ({ slug })),
    ...secondaryProjects.map(({ slug }) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const primary = projects.find((p) => p.slug === slug);
  const secondary = secondaryProjects.find((p) => p.slug === slug);
  const name = primary?.name ?? secondary?.name ?? "Project";
  const description = primary?.summary ?? secondary?.summary ?? "";
  const title = `${name} — Yug More`;
  const image = primary?.image ?? secondary?.cover.src ?? "/images/yug-professional.jpg";
  const ogImage = image.endsWith(".svg") ? "/images/yug-professional.jpg" : image;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/projects/${slug}/`,
      images: [{ url: ogImage, alt: name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const primary = projects.find((p) => p.slug === slug);
  const secondary = secondaryProjects.find((p) => p.slug === slug);

  if (!primary && !secondary) notFound();

  if (secondary) {
    return (
      <>
        <Nav current={`/projects/${slug}/`} />
        <main id="content" className="wrap case">
          <Link className="text-link" href="/#projects">
            ← Back to projects
          </Link>

          <header className="case-header">
            <p className="eyebrow">{secondary.category}</p>
            <h1>{secondary.name}</h1>
            <p className="lede">{secondary.tagline}</p>
            <div className="case-facts">
              <span>{secondary.status}</span>
              <span>·</span>
              <span>{secondary.stack.join(" · ")}</span>
            </div>

            {secondary.recognition && (
              <div style={{ marginTop: "0.9rem" }}>
                <span className="pill">{secondary.recognition}</span>
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1.2rem" }}>
              {secondary.links.map((l) => (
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
          </header>

          <section className="case-section">
            <h2>Interface &amp; Visuals</h2>
            <MediaGallery images={secondary.gallery} />
          </section>

          {secondary.videos && secondary.videos.length > 0 && (
            <section className="case-section">
              <h2>Demo &amp; Pitch</h2>
              {secondary.videos.map((v) => (
                <ClickToLoadVideo key={v.id} video={v} />
              ))}
            </section>
          )}

          <section className="case-section">
            <h2>Overview &amp; Role</h2>
            <p>{secondary.problem}</p>
            <dl className="case-brief">
              <dt>Contribution</dt>
              <dd>{secondary.myContributions}</dd>
              <dt>Stack</dt>
              <dd>{secondary.stack.join(" · ")}</dd>
            </dl>
          </section>

          <section className="case-section">
            <h2>Implementation &amp; Results</h2>
            <ul>
              {secondary.implementation.map((h) => (
                <li key={h}>{h}</li>
              ))}
              {secondary.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <section className="case-section">
            <h2>Verification &amp; Scope Boundaries</h2>
            <ul>
              {secondary.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </section>

          <section className="case-section">
            <h2>More Projects</h2>
            <div className="case-nav">
              {projects.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}/`}>
                  {p.name}
                </Link>
              ))}
              {secondaryProjects
                .filter((s) => s.slug !== slug)
                .map((s) => (
                  <Link key={s.slug} href={`/projects/${s.slug}/`}>
                    {s.name}
                  </Link>
                ))}
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const project = primary!;
  const brief = projectBriefs[slug];
  const contribution = contributions[slug];

  return (
    <>
      <Nav current={`/projects/${slug}/`} />
      <main id="content" className="wrap case">
        <Link className="text-link" href={project.kind === "research" ? "/#research" : "/#projects"}>
          ← Back to {project.kind === "research" ? "research" : "projects"}
        </Link>

        <header className="case-header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="lede">{project.tagline}</p>

          <div className="case-facts">
            <span>{project.status}</span>
            <span>·</span>
            <span>{project.stack}</span>
          </div>

          {project.recognition && (
            <div style={{ marginTop: "0.9rem" }}>
              <span className="pill">{project.recognition}</span>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1.2rem" }}>
            {project.links.map((l) => (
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

          <nav className="case-nav" aria-label="Case study sections">
            <a href="#overview">Overview</a>
            <a href="#results">Evaluation</a>
            <a href="#implementation">Architecture</a>
            <a href="#evidence">Sources</a>
          </nav>
        </header>

        <section className="case-section">
          <h2>{project.kind === "research" ? "Research Figures" : "Application Captures & Architecture"}</h2>
          <MediaGallery images={project.gallery} />
        </section>

        {project.videos && project.videos.length > 0 && (
          <section className="case-section" id="pitch">
            <h2>{project.slug === "parallel" ? "Application Pitch" : "Team Pitch"}</h2>
            {project.videos.map((v) => (
              <ClickToLoadVideo key={v.id} video={v} />
            ))}
          </section>
        )}

        <section className="case-section" id="overview">
          <h2>Overview</h2>
          {project.researchQuestion && (
            <blockquote className="research-question" style={{ marginBottom: "1rem" }}>
              {project.researchQuestion}
            </blockquote>
          )}
          <p>{project.problem}</p>
          <dl className="case-brief">
            <dt>Contribution</dt>
            <dd>{contribution.summary}</dd>
            <dt>Approach</dt>
            <dd>{brief.approach}</dd>
          </dl>

          <details>
            <summary style={{ cursor: "pointer", fontWeight: 600, color: "var(--accent-ink)" }}>
              Contribution details &amp; commit history
            </summary>
            <p style={{ marginTop: "0.75rem" }}>{contribution.detail}</p>
            <ul className="contribution-sources">
              {contribution.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="case-section" id="results">
          <h2>Evaluation &amp; Results</h2>
          <p style={{ fontSize: "1.08rem", fontWeight: 600 }}>{brief.result}</p>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>{brief.boundary}</p>

          {project.results.map((text) => (
            <p key={text}>{text}</p>
          ))}

          {project.slug === "marketpulse" && <ResultsExplorer />}

          <h3 style={{ marginTop: "1.25rem", fontSize: "1rem" }}>Known Limitations</h3>
          <ul>
            {project.limitations.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>

        <section className="case-section" id="implementation">
          <h2>How the System Works</h2>
          {project.implementation.map((text) => (
            <p key={text}>{text}</p>
          ))}

          {(project.slug === "parallel" ||
            project.slug === "safetylens" ||
            project.slug === "memoryfence") && (
            <CaseLab project={project.slug} />
          )}

          <div className="architecture">
            {project.nodes.map((node) => (
              <details key={node.title}>
                <summary>{node.title}</summary>
                <p>{node.description}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="case-section" id="evidence">
          <h2>Pinned Repository Sources</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            Links below point to pinned repository revision <code>{project.revision.slice(0, 7)}</code>.
          </p>
          <ul className="evidence-list">
            {project.sources.map((source) => (
              <li key={source.path}>
                <a
                  href={sourceUrl(project, source.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source.label} ↗
                </a>
                <small>{source.claim}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section">
          <h2>Explore Other Work</h2>
          <div className="case-nav">
            {projects
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}/`}>
                  {p.name}
                </Link>
              ))}
            {secondaryProjects.map((s) => (
              <Link key={s.slug} href={`/projects/${s.slug}/`}>
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
