import Link from "next/link";
import { site } from "@/lib/site";
import { MotionPreference } from "../interactive/MotionPreference";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-meta">
          <strong>{site.name}</strong>
          <p>
            Computer Science &amp; AI Systems · San José State University · © 2026 {site.name}
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link href="/#about">About</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#research">Research</Link>
          <Link href="/#teaching">Teaching</Link>
          <Link href="/resume/">Resume</Link>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <MotionPreference />
        </nav>
      </div>
    </footer>
  );
}
