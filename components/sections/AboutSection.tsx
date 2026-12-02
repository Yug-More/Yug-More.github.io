import Link from "next/link";
import { profile } from "@/lib/portfolio-data";
import { site } from "@/lib/site";

export function AboutSection() {
  return (
    <section id="about" className="band" aria-labelledby="about-heading">
      <div className="wrap about-layout">
        <figure className="portrait-card">
          <div className="portrait-img-box">
            <img
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              style={{ objectPosition: profile.portrait.objectPosition }}
              width={680}
              height={850}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <figcaption className="portrait-caption">
            {profile.portrait.caption} · {site.school}
          </figcaption>
        </figure>

        <div className="about-body">
          <p className="eyebrow">About</p>
          <h2 id="about-heading">Software engineer building inspectable, human-centered AI.</h2>

          <div className="about-prose">
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="about-highlights">
            <div className="about-stat">
              <strong>B.S. Computer Science</strong>
              <span>{site.school} · Expected May 2027</span>
            </div>
            <div className="about-stat">
              <strong>{profile.honors}</strong>
              <span>Academic &amp; campus recognition</span>
            </div>
          </div>

          <div className="about-links">
            <Link className="btn btn-primary" href="/resume/">
              View Resume
            </Link>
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
            <a className="btn btn-ghost" href={`mailto:${site.email}`}>
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
