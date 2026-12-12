"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/content";

export function ProjectView({ project }: { project: Project }) {
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    if (sessionStorage.getItem("portfolio-return") === "1") {
      sessionStorage.removeItem("portfolio-return");
      router.back();
      return;
    }
    router.push("/");
  };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (sessionStorage.getItem("portfolio-return") === "1") {
        sessionStorage.removeItem("portfolio-return");
        router.back();
        return;
      }
      router.push("/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <article className="case">
      <div className="case-bar">
        <Link href="/">Yug Amol More</Link>
        <button ref={closeRef} type="button" onClick={close}>
          Close
        </button>
      </div>
      <p className="eyebrow">{project.when}</p>
      <h1>{project.name}</h1>
      <p className="lede">{project.subtitle}</p>
      {project.figures.map((figure) => (
        <figure key={figure.src}>
          <a href={figure.src}>
            <img src={figure.src} alt={figure.alt} />
          </a>
          <figcaption>{figure.caption}</figcaption>
        </figure>
      ))}
      {project.paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.map((run, runIndex) =>
            run.strong ? <strong key={runIndex}>{run.text}</strong> : <span key={runIndex}>{run.text}</span>,
          )}
        </p>
      ))}
      {project.slug === "parallel" ? (
        <a className="pitch" href="https://www.youtube.com/watch?v=BCP2kmdBVRU">
          <img src="/logos/yc-square.svg" alt="Y Combinator" width={48} height={48} />
          <span>
            <strong>Spring 2026 Y Combinator application pitch</strong>
            Sean Aminov and I presented Parallel and the workspace we were building.
          </span>
          <img src="/video/yc-pitch.jpg" alt="Thumbnail of the Parallel application pitch" />
        </a>
      ) : null}
      <p className="meta">
        <span>{project.tech}</span>
        {project.github ? <a href={project.github}>GitHub</a> : null}
        {project.links?.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </p>
    </article>
  );
}
