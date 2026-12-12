"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { archiveProjects, projects, type ArchiveProject } from "@/lib/content";

const filters = ["All", "AI & Machine Learning", "Software Engineering", "Research", "Hackathons"] as const;

export default function ProjectArchivePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = useMemo(
    () => (filter === "All" ? archiveProjects : archiveProjects.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <main className="archive">
      <header className="archive-bar">
        <Link href="/">Yug Amol More</Link>
        <Link href="/#work">Selected work</Link>
      </header>
      <div className="archive-intro">
        <h1>All projects</h1>
        <p>
          Five projects lead the homepage. These are the other pieces of software, coursework, and hackathon work I want
          a visitor to be able to find.
        </p>
      </div>
      <div className="filters" role="tablist" aria-label="Project categories">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <section className="archive-flagship" aria-label="Homepage projects">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}/`}>
            <strong>{project.name}</strong>
            <span>{project.card}</span>
          </Link>
        ))}
      </section>
      <section className="archive-list">
        {visible.map((project) => (
          <ArchiveCard key={project.slug} project={project} />
        ))}
      </section>
    </main>
  );
}

function ArchiveCard({ project }: { project: ArchiveProject }) {
  return (
    <article id={project.slug}>
      <p>
        {project.category}
        <span>{project.when}</span>
      </p>
      <h2>{project.name}</h2>
      <p className="lede">{project.subtitle}</p>
      <p>{project.body}</p>
      <p className="meta">
        <span>{project.tech}</span>
        <a href={project.github}>GitHub</a>
      </p>
    </article>
  );
}
