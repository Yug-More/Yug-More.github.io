import Link from "next/link";
import { profile } from "@/lib/portfolio-data";
import { HeroNetworkCanvas } from "../interactive/HeroNetworkCanvas";

export function Hero() {
  return (
    <section className="hero-banner" aria-label="Introduction">
      <HeroNetworkCanvas />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="wrap hero-content">
        <p className="hero-eyebrow">San José State University · Computer Science · AI Systems</p>
        <h1 className="hero-title">{profile.headline}</h1>
        <p className="hero-subtitle">{profile.subheadline}</p>

        <div className="hero-actions">
          <a className="btn btn-hero-primary" href="#projects">
            Explore projects
          </a>
          <a className="btn btn-hero-secondary" href="#journey">
            View journey
          </a>
          <Link className="btn btn-hero-secondary" href="/resume/">
            Resume
          </Link>
        </div>

        <p className="hero-hint" aria-hidden="true">
          Interactive canvas · move pointer or click to emit a provenance signal
        </p>
      </div>
    </section>
  );
}
