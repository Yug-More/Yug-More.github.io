import fs from "node:fs";
import path from "node:path";
import { projects } from "./projects";
import {
  milestones,
  hackathonEvents,
  awards,
  experiences,
  leadershipRoles,
  beyondItems,
  secondaryProjects,
  additionalProjectArchive,
  profile,
  teachingData,
  teachingDemoVideo,
} from "./portfolio-data";
import { navItems, site } from "./site";

const FORBIDDEN_COPY_PATTERNS = [
  /supplied archive/i,
  /owner-provided/i,
  /internal\/supplied-photos/i,
  /asset-verification/i,
  /redesign-brief/i,
  /fall-detected/i,
];

export function validatePortfolioData(publicDir = path.join(process.cwd(), "public")): string[] {
  const errors: string[] = [];

  const seenIds = new Set<string>();
  const checkUniqueId = (kind: string, id: string) => {
    const key = `${kind}:${id}`;
    if (seenIds.has(key)) errors.push(`Duplicate ${kind} id: ${id}`);
    seenIds.add(key);
  };

  const checkPublicAsset = (context: string, src: string) => {
    if (!src.startsWith("/")) return;
    const diskPath = path.join(publicDir, src);
    if (!fs.existsSync(diskPath)) {
      errors.push(`Missing asset for ${context}: ${src}`);
    }
  };

  const checkCopy = (context: string, text: string | undefined) => {
    if (!text) return;
    for (const pattern of FORBIDDEN_COPY_PATTERNS) {
      if (pattern.test(text)) {
        errors.push(`Forbidden internal/sensitive copy (${pattern}) in ${context}: "${text.slice(0, 80)}"`);
      }
    }
  };

  checkPublicAsset("profile.portrait", profile.portrait.src);
  checkPublicAsset("teachingDemoVideo.thumbnail", teachingDemoVideo.thumbnail);
  checkCopy("profile.headline", profile.headline);
  checkCopy("profile.paragraphs", profile.paragraphs.join(" "));
  checkCopy("teachingData.intro", teachingData.intro);

  const projectSlugs = new Set<string>();
  for (const p of projects) {
    checkUniqueId("project", p.slug);
    projectSlugs.add(p.slug);
    checkPublicAsset(`project:${p.slug}.image`, p.image);
    checkCopy(`project:${p.slug}.tagline`, p.tagline);
    for (const g of p.gallery) {
      checkPublicAsset(`project:${p.slug}.gallery.${g.id}`, g.src);
      checkCopy(`project:${p.slug}.gallery.${g.id}`, g.caption);
    }
    for (const v of p.videos ?? []) {
      checkPublicAsset(`project:${p.slug}.video.${v.id}`, v.thumbnail);
    }
  }

  for (const sp of secondaryProjects) {
    checkUniqueId("secondaryProject", sp.slug);
    projectSlugs.add(sp.slug);
    checkPublicAsset(`secondaryProject:${sp.slug}.cover`, sp.cover.src);
    checkCopy(`secondaryProject:${sp.slug}.summary`, sp.summary);
    for (const g of sp.gallery) {
      checkPublicAsset(`secondaryProject:${sp.slug}.gallery.${g.id}`, g.src);
    }
    for (const v of sp.videos ?? []) {
      checkPublicAsset(`secondaryProject:${sp.slug}.video.${v.id}`, v.thumbnail);
    }
  }

  const eventIds = new Set<string>(hackathonEvents.map((e) => e.id));

  for (const m of milestones) {
    checkUniqueId("milestone", m.id);
    checkCopy(`milestone:${m.id}`, `${m.title} ${m.shortSummary} ${m.details.join(" ")}`);
    if (m.projectSlug && !projectSlugs.has(m.projectSlug)) {
      errors.push(`Milestone ${m.id} references unknown project slug: ${m.projectSlug}`);
    }
    if (m.eventId && !eventIds.has(m.eventId)) {
      errors.push(`Milestone ${m.id} references unknown event id: ${m.eventId}`);
    }
  }

  for (const ev of hackathonEvents) {
    checkUniqueId("event", ev.id);
    checkPublicAsset(`event:${ev.id}.cover`, ev.cover.src);
    checkCopy(`event:${ev.id}`, `${ev.name} ${ev.shortDescription} ${ev.whatWeBuilt ?? ""}`);
    if (ev.projectSlug && !projectSlugs.has(ev.projectSlug)) {
      errors.push(`Event ${ev.id} references unknown project slug: ${ev.projectSlug}`);
    }
    for (const g of ev.gallery) {
      checkPublicAsset(`event:${ev.id}.gallery.${g.id}`, g.src);
    }
  }

  for (const aw of awards) {
    checkUniqueId("award", aw.id);
    checkCopy(`award:${aw.id}`, `${aw.title} ${aw.placement}`);
    if (aw.eventId && !eventIds.has(aw.eventId)) {
      errors.push(`Award ${aw.id} references unknown event id: ${aw.eventId}`);
    }
  }

  for (const ex of experiences) {
    checkUniqueId("experience", ex.id);
    checkCopy(`experience:${ex.id}`, `${ex.role} ${ex.summary} ${ex.highlights.join(" ")}`);
    for (const photo of ex.photos ?? []) {
      checkPublicAsset(`experience:${ex.id}.${photo.id}`, photo.src);
    }
  }

  for (const lr of leadershipRoles) {
    checkUniqueId("leadership", lr.id);
    checkCopy(`leadership:${lr.id}`, `${lr.role} ${lr.summary}`);
  }

  for (const b of beyondItems) {
    checkUniqueId("beyond", b.id);
    checkCopy(`beyond:${b.id}`, `${b.title} ${b.summary} ${b.details.join(" ")}`);
    if (b.photo) {
      checkPublicAsset(`beyond:${b.id}.${b.photo.id}`, b.photo.src);
    }
    for (const g of b.gallery ?? []) {
      checkPublicAsset(`beyond:${b.id}.gallery.${g.id}`, g.src);
    }
  }

  for (const arch of additionalProjectArchive) {
    checkUniqueId("archive", arch.name);
    checkCopy(`archive:${arch.name}`, arch.summary);
  }

  if (navItems.length < 5) errors.push("Expected at least 5 top-level navigation items.");
  if (!site.email.includes("@")) errors.push("Invalid site.email");

  return errors;
}
