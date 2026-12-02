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
    assert.doesNotMatch(projectsTs, /hackathons\/snowflake\//i);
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

  it("maps every published photo to the event named by the owner's original folder", () => {
    const portfolioTs = readFileSync(join(ROOT, "lib/portfolio-data.ts"), "utf8");

    const segment = (idLiteral) => {
      const start = portfolioTs.indexOf(`    id: "${idLiteral}",`);
      assert.ok(start >= 0, `Missing record ${idLiteral}`);
      const end = portfolioTs.indexOf("\n  },\n", start);
      return portfolioTs.slice(start, end);
    };
    const pathsIn = (text) =>
      new Set([...text.matchAll(/"(\/images\/(?:hackathons|beyond|experience)\/[^"]+)"/g)].map((m) => m[1]));

    const folderToRecord = {
      "trae friends": {
        record: "trae-friends",
        files: [
          "/images/hackathons/trae-friends/trae-official-winner.webp",
          "/images/hackathons/trae-friends/trae-friends-banner.webp",
          "/images/hackathons/trae-friends/trae-pitch-stage.webp",
        ],
      },
      ibm: {
        record: "sjsu-ibm",
        files: [
          "/images/hackathons/sjsu-ibm/ibm-team-wall.webp",
          "/images/hackathons/sjsu-ibm/ibm-advisrai-stage.webp",
        ],
      },
      "daytona hackathon": {
        record: "daytona-hackathon",
        files: ["/images/hackathons/daytona/daytona-sponsor-backdrop.webp"],
      },
      yc: {
        record: "yc-visit",
        files: [
          "/images/beyond/yc/yc-sign.webp",
          "/images/beyond/yc/yc-deepmind-hackathon.webp",
        ],
      },
      "finalist spartup incubator": {
        record: "spartup-incubator",
        files: ["/images/beyond/spartup/spartup-finalist.webp"],
      },
      "experiences/google + experiences/meta tour": {
        record: "industry-visits",
        files: [
          "/images/beyond/industry-visits/google-bay-view.webp",
          "/images/beyond/industry-visits/meta-campus.webp",
        ],
      },
      "internship/L&L": {
        record: "ll-products",
        files: [
          "/images/experience/ll-products/ll-products-entrance.webp",
          "/images/experience/ll-products/ll-products-interns.webp",
        ],
      },
    };

    for (const [folder, { record, files }] of Object.entries(folderToRecord)) {
      const found = pathsIn(segment(record));
      assert.deepEqual([...found].sort(), [...files].sort(), `Photos for folder "${folder}" must be used only by ${record}`);
      for (const f of files) assert.ok(existsSync(join(PUBLIC_DIR, f)), `Missing ${f}`);
    }

    const evidenceBacked = {
      "scoop-ai": [
        "/images/hackathons/scoop-ai/scoop-prize-check.webp",
        "/images/hackathons/scoop-ai/scoop-whiteboard.webp",
      ],
      "snowflake-llama-lounge": [
        "/images/hackathons/snowflake/snowflake-presenting.webp",
        "/images/hackathons/snowflake/snowflake-demo-table.webp",
        "/images/hackathons/snowflake/snowflake-ai-hub-sign.webp",
      ],
    };
    for (const [record, files] of Object.entries(evidenceBacked)) {
      assert.deepEqual([...pathsIn(segment(record))].sort(), [...files].sort());
    }

    const owned = new Set([
      ...Object.values(folderToRecord).flatMap((v) => v.files),
      ...Object.values(evidenceBacked).flat(),
    ]);
    const walk = (dir) =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
      );
    for (const sub of ["hackathons", "beyond", "experience"]) {
      for (const file of walk(join(PUBLIC_DIR, "images", sub))) {
        const rel = "/" + file.slice(PUBLIC_DIR.length + 1);
        assert.ok(owned.has(rel), `Unmapped photo shipped without an owner-confirmed or on-photo-evidence event: ${rel}`);
      }
    }

    assert.doesNotMatch(portfolioTs, /spartup-certificate|ll-products-plant|ibm-podium|trae-winner\.webp|scoop-check|Certificate of Completion/);
  });
});
