import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, "out");
const PUBLIC_DIR = join(ROOT, "public");

const PROJECT_SLUGS = [
  "parallel",
  "safetylens",
  "memoryfence",
  "marketpulse",
  "pixelsense",
  "campusfit",
  "advisrai",
  "orq",
];

describe("Portfolio data & static export integrity", () => {
  it("keeps SnowFlake/Orq strictly separated from SafetyLens & Executable World", () => {
    const portfolioTs = readFileSync(join(ROOT, "lib/portfolio-data.ts"), "utf8");
    const projectsTs = readFileSync(join(ROOT, "lib/projects.ts"), "utf8");

    assert.match(portfolioTs, /snowflake-llama-lounge/);
    assert.match(portfolioTs, /projectName:\s*"Orq"/);
    assert.doesNotMatch(projectsTs, /snowflake-team|snowflake-table/i);
  });

  it("excludes internal brief wording and sensitive terms from source data", () => {
    const filesToCheck = [
      "lib/portfolio-data.ts",
      "lib/projects.ts",
      "lib/connections.ts",
      "lib/contributions.ts",
      "lib/site.ts",
    ];
    const banned = /supplied archive|owner-provided|redesign-brief|asset-verification|fall-detected\.png|\bGPA\b|grade point average/i;
    for (const rel of filesToCheck) {
      const content = readFileSync(join(ROOT, rel), "utf8");
      assert.doesNotMatch(content, banned, `Forbidden wording found in ${rel}`);
    }
  });

  it("verifies all referenced local /images/ paths exist in public/", () => {
    const filesToCheck = ["lib/portfolio-data.ts", "lib/projects.ts"];
    const imgMatches = new Set();
    for (const rel of filesToCheck) {
      const content = readFileSync(join(ROOT, rel), "utf8");
      for (const [, imgPath] of content.matchAll(/"(\/images\/[^"]+)"/g)) {
        imgMatches.add(imgPath);
      }
    }
    assert.ok(imgMatches.size >= 20, `Expected at least 20 image references, found ${imgMatches.size}`);
    for (const imgPath of imgMatches) {
      assert.ok(
        existsSync(join(PUBLIC_DIR, imgPath)),
        `Missing image file in public/: ${imgPath}`
      );
    }
  });

  it("exports all expected static routes and metadata in out/", () => {
    assert.ok(existsSync(OUT_DIR), "out/ directory must exist (run npm run build first)");
    const expectedFiles = [
      "index.html",
      "about/index.html",
      "resume/index.html",
      "404.html",
      "sitemap.xml",
      ...PROJECT_SLUGS.map((s) => `projects/${s}/index.html`),
    ];
    for (const f of expectedFiles) {
      assert.ok(existsSync(join(OUT_DIR, f)), `Missing exported file: ${f}`);
    }

    const indexHtml = readFileSync(join(OUT_DIR, "index.html"), "utf8");
    assert.match(indexHtml, /dataset\.theme/);
    assert.match(indexHtml, /yug-theme/);
    assert.doesNotMatch(indexHtml, /newsreader/i);
    assert.match(indexHtml, /MemoryFence/);
    assert.match(indexHtml, /May 2026/);
    assert.match(indexHtml, /\$5,000/);
  });

  it("confirms GitHub Pages workflow deploys only on main", () => {
    const workflow = readFileSync(join(ROOT, ".github/workflows/pages.yml"), "utf8");
    assert.match(workflow, /branches:\s*\n?\s*-\s*main|branches:\s*\[\s*main\s*\]/);
    assert.doesNotMatch(workflow, /feature\//);
  });

  it("confirms no prohibited image artifacts exist in public/images", () => {
    const walk = (dir) => {
      const out = [];
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) out.push(...walk(p));
        else out.push(p);
      }
      return out;
    };
    const imgs = walk(join(PUBLIC_DIR, "images"));
    for (const img of imgs) {
      assert.doesNotMatch(img, /fall-detected|safetylens\.png|parallel\.png$/i);
    }
  });
});
