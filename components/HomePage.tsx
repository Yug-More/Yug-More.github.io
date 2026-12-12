"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Airplane } from "@/components/Airplane";
import { honors, milestones, projects, stories, type Milestone, type Project, type Story } from "@/lib/content";

const resumeHref = "/resume/Yug-Amol-More-Resume.pdf";
const sectionIds = ["journey", "work", "honors", "hackathons"] as const;

export function HomePage() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const honorRef = useRef<HTMLDivElement>(null);
  const journalRef = useRef<HTMLDivElement>(null);
  const valleyRef = useRef<HTMLDivElement>(null);
  const research = projects.filter((project) => project.kind === "research");
  const engineering = projects.filter((project) => project.kind === "engineering");
  const hackathons = stories.filter((item) => item.lane === "hackathon");
  const valley = stories.filter((item) => item.lane === "valley");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [story, setStory] = useState<Story | null>(null);
  const [journey, setJourney] = useState<Milestone | null>(null);
  const [teachingVideoPlaying, setTeachingVideoPlaying] = useState(false);
  const [navPinned, setNavPinned] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (reduce) {
      nodes.forEach((node) => node.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );
    // Mark already-visible sections before enabling hide styles to avoid a blank first paint.
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 40) node.classList.add("in");
      else observer.observe(node);
    });
    requestAnimationFrame(() => document.documentElement.classList.add("motion-ready"));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setNavPinned(window.scrollY > 220);
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => dialog?.querySelector("button")?.focus());
  };

  const openStory = (item: Story) => {
    setJourney(null);
    setStory(item);
    showDialog();
  };

  const openJourney = (item: Milestone) => {
    setStory(null);
    setJourney(item);
    showDialog();
  };

  const closeStory = () => {
    setStory(null);
    setJourney(null);
    dialogRef.current?.close();
  };

  const scrollRail = (rail: HTMLDivElement | null, direction: number) => {
    if (!rail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.72, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <a className="skip" href="#introduction">
        Skip to introduction
      </a>
      <header className={`nav${navPinned ? " pinned" : ""}`}>
        <a href="#top">Yug Amol More</a>
        <nav aria-label="Sections">
          <a href="#journey" className={activeSection === "journey" ? "active" : undefined}>
            Timeline
          </a>
          <a href="#work" className={activeSection === "work" ? "active" : undefined}>
            Research
          </a>
          <a href="#honors" className={activeSection === "honors" ? "active" : undefined}>
            Honors
          </a>
          <a href="#hackathons" className={activeSection === "hackathons" ? "active" : undefined}>
            Hackathons
          </a>
          <a href={resumeHref}>Résumé</a>
        </nav>
      </header>

      <div id="top">
        <Airplane key="flight-v3" />
      </div>

      <section className="intro reveal" id="introduction">
        <img
          src="/portrait/yug-professional.jpg"
          alt="Portrait of Yug Amol More"
          width={1200}
          height={1800}
        />
        <div>
          <h1>Hi, I&apos;m Yug Amol More.</h1>
          <p>
            I&apos;m a{" "}
            <a href="https://www.sjsu.edu/cs/programs/bs-computer-science.php" target="_blank" rel="noreferrer">
              Computer Science
            </a>{" "}
            undergraduate at{" "}
            <a href="https://www.sjsu.edu/" target="_blank" rel="noreferrer">
              San José State University
            </a>
            , expecting to graduate in May 2027. I&apos;m interested in <strong>artificial intelligence</strong>,{" "}
            <strong>AI agent security</strong>, <strong>machine learning</strong>, and{" "}
            <strong>intelligent systems</strong>. My research explores how autonomous agents can manage persistent
            information securely, and my engineering work builds practical intelligent systems around that question. I
            also develop products, compete in hackathons, and mentor students.
          </p>
          <p className="links">
            <a href="https://github.com/Yug-More">GitHub</a>
            <a href="https://www.linkedin.com/in/yugmore13">LinkedIn</a>
            <a href="mailto:yugmore20@gmail.com">Email</a>
            <a href={resumeHref}>Résumé</a>
          </p>
        </div>
      </section>

      <section className="band reveal" id="journey" aria-labelledby="journey-title">
        <div className="band-head">
          <div>
            <h2 id="journey-title">Timeline</h2>
            <p>
              A chronological path through school, teaching, campus leadership, and internships — from San José State
              through industry roles and the work that sits beside them.
            </p>
          </div>
          <div className="rail-controls">
            <button type="button" onClick={() => scrollRail(journeyRef.current, -1)} aria-label="Previous experiences">
              ←
            </button>
            <button type="button" onClick={() => scrollRail(journeyRef.current, 1)} aria-label="Next experiences">
              →
            </button>
          </div>
        </div>
        <div
          className="rail"
          ref={journeyRef}
          tabIndex={0}
          aria-label="Academic and professional timeline"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") scrollRail(journeyRef.current, 1);
            if (event.key === "ArrowLeft") scrollRail(journeyRef.current, -1);
          }}
        >
          {milestones.map((item, index) => (
            <button
              type="button"
              className={`milestone ${index % 2 === 0 ? "above" : "below"}`}
              key={`${item.role}-${item.when}`}
              onClick={() => openJourney(item)}
            >
              <div className={`mark ${item.logoShape ?? "seal"}`}>
                {item.logo ? <img src={item.logo} alt="" /> : <span className="wordmark">{item.wordmark}</span>}
              </div>
              <div className="milestone-copy">
                <p className="when">{item.when}</p>
                <h3>{item.role}</h3>
                <p className="org">{item.org}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="band work reveal" id="work" aria-labelledby="work-title">
        <div className="band-head wrap">
          <h2 id="work-title">Research & projects</h2>
        </div>
        <div className="wrap">
          <p className="group-label">Research</p>
          <div className="gallery">
            {research.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <p className="group-label">Engineering</p>
          <div className="gallery">
            {engineering.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
            <Link href="/projects/" className="work-card explore-card">
              <span className="frame explore-frame">
                <em>Archive</em>
                FindIt, PixelSense, CampusFit, and the rest of the work.
              </span>
              <span className="work-copy">
                <strong>Explore the archive</strong>
                <span>Coursework, hackathon builds, and smaller tools beyond the five projects above.</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="band teach reveal" id="teaching" aria-labelledby="teaching-title">
        <div className="teach-grid wrap">
          <div>
            <h2 id="teaching-title">Teaching</h2>
            <p>
              As an undergraduate teaching assistant for CS 22A, CS 46A, and CS 171, I teach Python, Java, and machine
              learning. I also served as a Computer Science Tutor before becoming Head Computer Science Tutor, where I
              mentor six tutors. One lesson walks through building a multiplication game in Python.
            </p>
          </div>
          {teachingVideoPlaying ? (
            <div className="lesson-player">
              <iframe
                title="Building a Multiplication Game in Python — teaching sample"
                src="https://drive.google.com/file/d/1bIrfxvQa2X30kIQEyGr7SzCPwgR8HVzy/preview?autoplay=1"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
              <button
                className="lesson-close"
                type="button"
                onClick={() => setTeachingVideoPlaying(false)}
                aria-label="Close teaching video"
              >
                Close
              </button>
            </div>
          ) : (
            <button className="lesson" type="button" onClick={() => setTeachingVideoPlaying(true)}>
              <img
                src="/video/teaching.jpg"
                alt="Yug explaining a Python multiplication game at the whiteboard"
                width={800}
                height={450}
              />
              <span>Python lesson</span>
              <strong>Building a Multiplication Game in Python</strong>
              <em>Play the lesson here</em>
              <span className="play" aria-hidden="true">
                ▶
              </span>
            </button>
          )}
        </div>
      </section>

      <section className="band reveal" id="honors" aria-labelledby="honors-title">
        <div className="band-head">
          <h2 id="honors-title">Honors</h2>
        </div>
        <div
          className="honors"
          ref={honorRef}
          tabIndex={0}
          aria-label="Honors and achievements"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") scrollRail(honorRef.current, 1);
            if (event.key === "ArrowLeft") scrollRail(honorRef.current, -1);
          }}
        >
          {honors.map((honor) => (
            <article key={honor.place + honor.detail}>
              {honor.logo ? (
                <div className={`mark ${honor.logoShape ?? "seal"}`}>
                  <img src={honor.logo} alt={honor.logoAlt ?? ""} />
                </div>
              ) : null}
              <h3>{honor.place}</h3>
              <p>{honor.detail}</p>
              <span>{honor.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="band yc wrap reveal" aria-label="Y Combinator application pitch">
        <img className="yc-mark" src="/logos/yc-square.svg" alt="Y Combinator" width={84} height={84} />
        <div>
          <h2>Parallel — Y Combinator Application Pitch</h2>
          <p>
            Sean Aminov and I presented Parallel in our Spring 2026 Y Combinator application, sharing our vision for a
            collaborative workspace powered by intelligent agents.
          </p>
        </div>
        <a className="film yc-film" href="https://www.youtube.com/watch?v=BCP2kmdBVRU">
          <img src="/video/yc-pitch.jpg" alt="Thumbnail of the Parallel Y Combinator application video" width={1280} height={720} />
          <span className="play" aria-hidden="true">
            ▶
          </span>
        </a>
      </section>

      <section className="band reveal" id="hackathons" aria-labelledby="journal-title">
        <div className="band-head">
          <div>
            <h2 id="journal-title">Hackathons & entrepreneurship</h2>
            <p>
              Through 30+ hackathons, I&apos;ve explored new technologies, collaborated with multidisciplinary teams, and
              developed ideas into working products.
            </p>
          </div>
          <div className="rail-controls">
            <button type="button" onClick={() => scrollRail(journalRef.current, -1)} aria-label="Previous photographs">
              ←
            </button>
            <button type="button" onClick={() => scrollRail(journalRef.current, 1)} aria-label="Next photographs">
              →
            </button>
          </div>
        </div>
        <div
          className="journal"
          ref={journalRef}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") scrollRail(journalRef.current, 1);
            if (event.key === "ArrowLeft") scrollRail(journalRef.current, -1);
          }}
        >
          {hackathons.map((item) => (
            <StoryCard key={item.id} item={item} onOpen={openStory} />
          ))}
        </div>
      </section>

      <section className="band reveal" id="valley" aria-labelledby="valley-title">
        <div className="band-head">
          <div>
            <h2 id="valley-title">Silicon Valley</h2>
            <p>Industry visits with ACM SJSU.</p>
          </div>
          <div className="rail-controls">
            <button type="button" onClick={() => scrollRail(valleyRef.current, -1)} aria-label="Previous visits">
              ←
            </button>
            <button type="button" onClick={() => scrollRail(valleyRef.current, 1)} aria-label="Next visits">
              →
            </button>
          </div>
        </div>
        <div
          className="journal"
          ref={valleyRef}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") scrollRail(valleyRef.current, 1);
            if (event.key === "ArrowLeft") scrollRail(valleyRef.current, -1);
          }}
        >
          {valley.map((item) => (
            <StoryCard key={item.id} item={item} onOpen={openStory} />
          ))}
        </div>
      </section>

      <footer className="footer reveal" id="contact">
        <div>
          <p className="footer-name">Yug Amol More</p>
          <p className="footer-note">San José · building careful intelligent systems.</p>
        </div>
        <p className="links">
          <a href="https://github.com/Yug-More">GitHub</a>
          <a href="https://www.linkedin.com/in/yugmore13">LinkedIn</a>
          <a href="mailto:yugmore20@gmail.com">yugmore20@gmail.com</a>
          <a href={resumeHref}>Résumé</a>
        </p>
      </footer>

      <dialog
        ref={dialogRef}
        className={journey ? "story sheet" : "story"}
        aria-labelledby="story-title"
        onClose={() => {
          setStory(null);
          setJourney(null);
        }}
      >
        {journey ? (
          <JourneySheet item={journey} story={stories.find((entry) => entry.id === journey.story)} onClose={closeStory} />
        ) : story ? (
          <>
            <div className="story-top">
              <p>{story.when}</p>
              <button type="button" onClick={closeStory}>
                Close
              </button>
            </div>
            <h3 id="story-title">{story.title}</h3>
            <p>{story.body}</p>
            {story.link ? (
              <p>
                <a href={story.link.href}>{story.link.label}</a>
              </p>
            ) : null}
            {story.videoLink ? (
              <p>
                <a href={story.videoLink.href} target="_blank" rel="noreferrer">
                  {story.videoLink.label}
                </a>
              </p>
            ) : null}
            {story.images.length > 0 ? <StoryGallery key={story.id} images={story.images} /> : null}
          </>
        ) : null}
      </dialog>
    </>
  );
}

function JourneySheet({ item, story, onClose }: { item: Milestone; story?: Story; onClose: () => void }) {
  return (
    <>
      <button type="button" className="sheet-x" onClick={onClose} aria-label="Close">
        ×
      </button>
      <h3 id="story-title">{item.role}</h3>
      <p className="sheet-org">{item.org}</p>
      <p className="sheet-copy">{item.text}</p>
      {story?.images.length ? <StoryGallery key={story.id} images={story.images} /> : null}
      <dl className="sheet-meta">
        {story?.link ? (
          <div>
            <dt>Link</dt>
            <dd>
              <a href={story.link.href}>{story.link.label}</a>
            </dd>
          </div>
        ) : null}
        {story?.videoLink ? (
          <div>
            <dt>Presentation</dt>
            <dd>
              <a href={story.videoLink.href} target="_blank" rel="noreferrer">
                {story.videoLink.label}
              </a>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Date</dt>
          <dd>{item.when}</dd>
        </div>
      </dl>
      <button type="button" className="sheet-close" onClick={onClose}>
        Close
      </button>
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="work-card"
      onClick={() => sessionStorage.setItem("portfolio-return", "1")}
    >
      <span className="frame">
        <img src={project.image} alt={project.imageAlt} style={{ objectFit: project.fit }} />
      </span>
      <span className="work-copy">
        <strong>{project.name}</strong>
        <span>{project.card}</span>
      </span>
    </Link>
  );
}

function StoryGallery({ images }: { images: Story["images"] }) {
  const [index, setIndex] = useState(0);
  const image = images[Math.min(index, images.length - 1)];
  const step = (delta: number) => setIndex((current) => (current + delta + images.length) % images.length);
  return (
    <div className="gallery-view">
      <figure className="gallery-frame">
        <img src={image.src} alt={image.alt} width={image.w} height={image.h} />
      </figure>
      {images.length > 1 ? (
        <div className="gallery-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
            ←
          </button>
          <span>
            {index + 1} / {images.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next photograph">
            →
          </button>
        </div>
      ) : null}
      {images.length > 1 ? (
        <div className="thumbs">
          {images.map((frame, frameIndex) => (
            <button
              type="button"
              key={frame.src}
              className={frameIndex === index ? "on" : ""}
              onClick={() => setIndex(frameIndex)}
              aria-label={`Show photograph ${frameIndex + 1}`}
            >
              <img src={frame.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StoryCard({ item, onOpen }: { item: Story; onOpen: (story: Story) => void }) {
  return (
    <button type="button" className="shot" onClick={() => onOpen(item)}>
      <span className="media">
        {item.images[0] ? (
          <img src={item.images[0].src} alt={item.images[0].alt} />
        ) : (
          <span className="poster">
            <em>{item.when}</em>
            <strong>{item.plate}</strong>
          </span>
        )}
      </span>
      <span>
        <strong>{item.title}</strong>
        {item.caption}
      </span>
    </button>
  );
}
