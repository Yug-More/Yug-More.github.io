import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'out';
const projectSlugs = [
  'parallel',
  'safetylens',
  'memoryfence',
  'marketpulse',
  'pixelsense',
  'campusfit',
  'advisrai',
  'orq',
];

const pages = [
  '404.html',
  'about/index.html',
  'index.html',
  'resume/index.html',
  ...projectSlugs.map((slug) => `projects/${slug}/index.html`),
];

let links = 0;

const aboutHtml = readFileSync(join(root, 'about/index.html'), 'utf8');
for (const content of ['id="explorer"', 'class="map-alternative"', 'Read every connection as a list']) {
  if (!aboutHtml.includes(content)) {
    throw new Error(`Missing accessible ResearchExplorer content on about page: ${content}`);
  }
}

for (const slug of ['parallel', 'memoryfence', 'marketpulse', 'safetylens']) {
  const page = readFileSync(join(root, `projects/${slug}/index.html`), 'utf8');
  if (!page.includes('class="evidence-list"') || !page.includes('id="implementation"')) {
    throw new Error(`${slug}: essential static reference content is missing`);
  }
}

const forbiddenHtmlRegex =
  /\bGPA\b|grade point average|fall-detected\.png|safetylens\.png|tel:\+1813|supplied archive|owner-provided|redesign-brief|asset-verification/i;

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) {
    throw new Error(`${page}: expected exactly one <h1>, found ${h1Count}`);
  }
  if (forbiddenHtmlRegex.test(html)) {
    throw new Error(`${page}: prohibited content detected`);
  }
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!raw.startsWith('/') && !raw.startsWith('#')) continue;
    const url = new URL(raw, `https://portfolio.test/${page.replace('index.html', '')}`);
    const pathname = decodeURIComponent(url.pathname);
    const target = join(root, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    if (!existsSync(target)) {
      throw new Error(`${page}: missing target for ${raw} -> ${target}`);
    }
    if (url.hash && target.endsWith('.html')) {
      const content = readFileSync(target, 'utf8');
      if (!content.includes(`id="${url.hash.slice(1)}"`)) {
        throw new Error(`${page}: missing anchor ${raw}`);
      }
    }
    links++;
  }
}

function listFilesRecursive(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFilesRecursive(full));
    else out.push(entry.name);
  }
  return out;
}

const exportedImages = listFilesRecursive(join(root, 'images'));
if (exportedImages.some((name) => name === 'safetylens.png' || name.includes('fall-detected'))) {
  throw new Error('Prohibited media exported in out/images');
}

console.log(
  `Verified ${pages.length} portfolio pages, ${links} local links/assets, headings, anchors, and prohibited-content checks.`
);
