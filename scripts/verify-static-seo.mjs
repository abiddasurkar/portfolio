import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const OUT_DIR = path.resolve('out');
const BASE_PATH = process.env.EXPECTED_BASE_PATH || '';

const EXPECTED_PROJECT_SLUGS = [
  'job-hunter-ai',
  'biai',
  'coupon-referral-marketplace',
  'vulnerability-detector',
  'pet-adoption',
  'progress-tracker',
  'banking-dashboard',
  'document-processing-system',
  'multi-data-dashboard',
  'ecommerce-platform',
  'portfolio',
];

const EXPECTED_ARTICLE_SLUGS = [
  '8-agent-pega-to-camunda-langgraph',
  'enterprise-agentic-studio-aks',
  'figma-to-react-multi-agent-llm',
  'legacy-jquery-to-react-kendo-migration',
  'nextjs-16-static-export-windows-rsc-fix',
];

const EXPECTED_HTML_FILES = [
  'index.html',
  'about/index.html',
  'projects/index.html',
  'blog/index.html',
  'contact/index.html',
  '404.html',
  ...EXPECTED_PROJECT_SLUGS.map((slug) => `projects/${slug}/index.html`),
  ...EXPECTED_ARTICLE_SLUGS.map((slug) => `blog/${slug}/index.html`),
];

const REQUIRED_STATIC_FILES = [
  '.nojekyll',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'user.jpg',
  'ABID_FullStack_Developer_4Yrs_Experience.pdf',
  'googled2457e5cdbad9c63.html',
  'manifest.webmanifest',
  'icon.svg',
  'favicon.ico',
  'logo192.png',
  'logo512.png',
];

const BANNED_LEGACY_STRINGS = [
  'Frontend Specialist',
  'AbidDasurkar_Frontend_NextJS_Developer.pdf',
  'https://github.com/abiddasurkar/abiddasurkar',
  'https://abiddasurkar.github.io/portfolio/abiddasurkar',
];

function assertExists(relPath) {
  const full = path.join(OUT_DIR, relPath);
  assert.ok(fs.existsSync(full), `Missing expected output file: ${relPath}`);
  return full;
}

function resolveLocalAssetPath(rawUrl) {
  if (!rawUrl || rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('mailto:') || rawUrl.startsWith('tel:') || rawUrl.startsWith('#') || rawUrl.startsWith('data:')) {
    return null;
  }
  const cleanUrl = rawUrl.split('#')[0].split('?')[0];
  if (!cleanUrl.startsWith('/')) return null;

  let stripped = cleanUrl;
  if (BASE_PATH) {
    assert.ok(
      cleanUrl === BASE_PATH || cleanUrl.startsWith(`${BASE_PATH}/`),
      `Local path missing basePath "${BASE_PATH}": ${cleanUrl}`
    );
    stripped = cleanUrl.slice(BASE_PATH.length) || '/';
  }

  if (stripped === '/') return 'index.html';
  const rel = stripped.replace(/^\//, '');
  if (fs.existsSync(path.join(OUT_DIR, rel)) && fs.statSync(path.join(OUT_DIR, rel)).isFile()) {
    return rel;
  }
  if (fs.existsSync(path.join(OUT_DIR, rel, 'index.html'))) {
    return path.join(rel, 'index.html');
  }
  if (fs.existsSync(path.join(OUT_DIR, `${rel}.html`))) {
    return `${rel}.html`;
  }
  return rel;
}

console.log(`Auditing static export in ${OUT_DIR} (EXPECTED_BASE_PATH="${BASE_PATH}")...`);

// 1. Check required root assets
for (const file of REQUIRED_STATIC_FILES) {
  const full = assertExists(file);
  const stat = fs.statSync(full);
  if (file !== '.nojekyll') {
    assert.ok(stat.size > 0, `Asset is empty: ${file}`);
  }
}

// 1.5 Verify Windows RSC segment normalization
assertExists('about/__next.about.__PAGE__.txt');
assertExists('projects/job-hunter-ai/__next.projects.$d$slug.__PAGE__.txt');
assert.ok(
  !fs.existsSync(path.join(OUT_DIR, 'about', '__next.about')),
  'Found un-flattened Windows __next.about directory in out/'
);

// 2. Validate robots.txt & sitemap.xml & llms.txt
const robots = fs.readFileSync(path.join(OUT_DIR, 'robots.txt'), 'utf8');
assert.match(robots, /Sitemap:\s+https:\/\/abiddasurkar\.github\.io\/portfolio\/sitemap\.xml/);
assert.match(robots, /User-Agent:\s*GPTBot/i);

const sitemap = fs.readFileSync(path.join(OUT_DIR, 'sitemap.xml'), 'utf8');
for (const slug of EXPECTED_PROJECT_SLUGS) {
  assert.ok(
    sitemap.includes(`https://abiddasurkar.github.io/portfolio/projects/${slug}/`),
    `Sitemap missing project URL: ${slug}`
  );
}
for (const slug of EXPECTED_ARTICLE_SLUGS) {
  assert.ok(
    sitemap.includes(`https://abiddasurkar.github.io/portfolio/blog/${slug}/`),
    `Sitemap missing article URL: ${slug}`
  );
}

const llms = fs.readFileSync(path.join(OUT_DIR, 'llms.txt'), 'utf8');
assert.match(llms, /Full Stack AI Engineer/);
assert.match(llms, /ABID_FullStack_Developer_4Yrs_Experience\.pdf/);

// 3. Validate all HTML routes, SEO tags, JSON-LD blocks, and local references
for (const relHtml of EXPECTED_HTML_FILES) {
  const full = assertExists(relHtml);
  const html = fs.readFileSync(full, 'utf8');

  assert.match(html, /<title>[^<]+<\/title>/, `Missing <title> in ${relHtml}`);
  assert.match(html, /<meta name="description" content="[^"]+"/, `Missing meta description in ${relHtml}`);

  if (relHtml !== '404.html') {
    assert.match(html, /<link rel="canonical" href="https:\/\/abiddasurkar\.github\.io\/portfolio/, `Missing/invalid canonical in ${relHtml}`);
    assert.match(html, /property="og:title"/, `Missing og:title in ${relHtml}`);
    assert.match(html, /property="og:image"/, `Missing og:image in ${relHtml}`);
  }

  for (const banned of BANNED_LEGACY_STRINGS) {
    assert.ok(!html.includes(banned), `Found stale string "${banned}" in ${relHtml}`);
  }

  // Guard against double-encoded UTF-8 mojibake (e.g., Windows-1252 mangled emojis or dashes)
  const MOJIBAKE_RE = /\u00F0\u0178|\u00E2\u20AC|\u00E2\u2013|\u00E2\u0161|\u00C2\u00B7/;
  assert.ok(!MOJIBAKE_RE.test(html), `Found UTF-8 mojibake in ${relHtml}`);

  // Validate JSON-LD scripts
  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(jsonLdMatches.length >= 1, `Expected JSON-LD schema in ${relHtml}`);
  for (const [, rawJson] of jsonLdMatches) {
    const parsed = JSON.parse(rawJson);
    assert.equal(parsed['@context'], 'https://schema.org', `Invalid JSON-LD @context in ${relHtml}`);
  }

  // Validate local src / href references
  const attrMatches = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)];
  for (const [, rawUrl] of attrMatches) {
    const resolved = resolveLocalAssetPath(rawUrl);
    if (resolved) {
      assert.ok(
        fs.existsSync(path.join(OUT_DIR, resolved)),
        `Broken local reference "${rawUrl}" (resolved "${resolved}") inside ${relHtml}`
      );
    }
  }
}

console.log(`PASS: Verified ${EXPECTED_HTML_FILES.length} HTML routes, ${REQUIRED_STATIC_FILES.length} core assets, JSON-LD schemas, sitemap.xml, robots.txt, and llms.txt.`);
