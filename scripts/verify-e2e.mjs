import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const OUT_DIR = path.resolve('out');
const BASE_PATH = (process.env.EXPECTED_BASE_PATH || '').replace(/\/$/, '');
const LIVE_URL = process.env.LIVE_URL || '';
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/opt/google/chrome/chrome',
].filter(Boolean);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function findBrowserExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('No Chrome/Edge executable found on this machine');
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let rel = urlPath;

      if (BASE_PATH) {
        if (!urlPath.startsWith(BASE_PATH)) {
          res.writeHead(404);
          res.end('Not found (outside basePath)');
          return;
        }
        rel = urlPath.slice(BASE_PATH.length) || '/';
      }

      const cleaned = rel.replace(/^\//, '');
      let filePath = path.join(OUT_DIR, cleaned);

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`;
      }

      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        const notFoundPage = path.join(OUT_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.existsSync(notFoundPage) ? fs.readFileSync(notFoundPage) : 'Not found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, origin: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function assertNoOverflow(page, label) {
  const report = await page.evaluate(() => {
    const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    const cardOverflows = [];
    document.querySelectorAll('article').forEach((article) => {
      const aRect = article.getBoundingClientRect();
      if (aRect.width === 0) return;
      article.querySelectorAll('a, button').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (r.right > aRect.right + 1 || r.left < aRect.left - 1) {
          cardOverflows.push({
            text: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40),
            elRight: Math.round(r.right),
            cardRight: Math.round(aRect.right),
          });
        }
      });
    });
    return {
      docOverflow,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      cardOverflows,
    };
  });

  assert.equal(
    report.docOverflow,
    false,
    `Horizontal page overflow on ${label}: scrollWidth=${report.scrollWidth} > clientWidth=${report.clientWidth}`
  );
  assert.equal(
    report.cardOverflows.length,
    0,
    `Card child overflow on ${label}: ${JSON.stringify(report.cardOverflows)}`
  );
}

async function run() {
  const executablePath = findBrowserExecutable();
  const started = LIVE_URL ? { server: null, origin: new URL(LIVE_URL).origin } : await startStaticServer();
  const { server, origin } = started;
  const rootUrl = LIVE_URL ? (LIVE_URL.endsWith('/') ? LIVE_URL : `${LIVE_URL}/`) : `${origin}${BASE_PATH}/`;
  const browser = await chromium.launch({ executablePath, headless: true });

  const errors = [];
  let allow404 = false;

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await context.newPage();

    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const txt = msg.text();
        if (!allow404 || !txt.includes('404')) {
          errors.push(`console.error: ${txt}`);
        }
      }
    });
    page.on('response', (res) => {
      const status = res.status();
      if (status >= 400 && !allow404 && res.url().startsWith(origin)) {
        errors.push(`HTTP ${status} on ${res.url()}`);
      }
    });

    // 1. HOME MODULE
    console.log(`[1/7] Testing Home (${rootUrl})...`);
    await page.goto(rootUrl, { waitUntil: 'networkidle' });
    await page.locator('h1').waitFor();
    await assertNoOverflow(page, 'Home desktop');
    const heroText = await page.locator('h1').innerText();
    assert.match(heroText, /Agentic AI Systems/);

    // Verify portrait loaded cleanly
    const homeImgLoaded = await page.evaluate(() => {
      const img = document.querySelector('img[alt*="Abid Dasurkar"]');
      return Boolean(img && img.complete && img.naturalWidth > 0);
    });
    assert.equal(homeImgLoaded, true, 'Home portrait failed to load');

    // Verify Resume PDF link returns 200
    const resumeHref = await page.locator('a[download]').first().getAttribute('href');
    const resumeTargetUrl = resumeHref.startsWith('http') ? resumeHref : `${origin}${resumeHref}`;
    const resumeRes = await page.request.get(resumeTargetUrl);
    assert.equal(resumeRes.status(), 200, `Resume PDF HTTP status failed: ${resumeTargetUrl}`);

    // Verify Copy Email button
    await page.getByRole('button', { name: /Copy Email/i }).click();
    await page.getByRole('button', { name: /Email Copied/i }).waitFor();

    // Showcase interaction
    await page.getByRole('button', { name: /02.*BIAI/i }).click();
    await page.getByRole('heading', { name: /BIAI — AI Business Advisor/i }).waitFor();
    await page.getByRole('button', { name: 'Next featured project' }).click();
    await page.getByRole('heading', { name: /Coupon Referral Marketplace/i }).waitFor();

    // 2. THEME MODULE (Browser/System auto-detection + live OS sync + manual override)
    console.log('[2/7] Testing Browser/System Theme detection & persistence...');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(() => document.documentElement.classList.contains('dark') === true);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForFunction(() => document.documentElement.classList.contains('dark') === false);

    const themeToggleBtn = page.getByRole('button', { name: /Switch to (dark|light) mode/i });
    await themeToggleBtn.click();
    const toggledDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    assert.equal(toggledDark, true, 'Manual theme toggle did not switch to dark');
    await page.reload({ waitUntil: 'networkidle' });
    const persistedDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    assert.equal(persistedDark, true, 'Manual override did not persist across reload');

    // Toggle back to match system light and verify override clears so OS tracking resumes
    await page.getByRole('button', { name: /Switch to light mode/i }).click();
    const overrideAfterReset = await page.evaluate(() => localStorage.getItem('portfolio-theme-override'));
    assert.equal(overrideAfterReset, null, 'Override should clear when matching browser theme');

    // 3. MOBILE NAVBAR MODULE
    console.log('[3/7] Testing Mobile Navbar drawer...');
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoOverflow(page, 'Home mobile');
    const openMenuBtn = page.getByRole('button', { name: 'Open menu' });
    await openMenuBtn.click();
    await page.locator('#mobile-nav').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.locator('#mobile-nav').waitFor({ state: 'hidden' });
    await openMenuBtn.click();
    await page.locator('#mobile-nav a', { hasText: 'About' }).click();
    await page.waitForURL('**/about/');
    await assertNoOverflow(page, 'About mobile');
    await page.setViewportSize({ width: 1440, height: 900 });
    await assertNoOverflow(page, 'About desktop');

    // 4. ABOUT MODULE
    console.log('[4/7] Testing About page & interactive tabs...');
    const aboutImgLoaded = await page.evaluate(() => {
      const img = document.querySelector('img[alt*="Abid Dasurkar"]');
      return Boolean(img && img.complete && img.naturalWidth > 0);
    });
    assert.equal(aboutImgLoaded, true, 'About portrait failed to load');
    await page.getByText('Mashreq (via Synechron)').waitFor();

    await page.getByRole('tab', { name: 'Education' }).click();
    await page.getByText(/Finolex Academy of Management & Technology/i).waitFor({ state: 'visible' });
    await page.getByRole('tab', { name: 'Technical Skills Matrix' }).click();
    await page.getByRole('heading', { name: 'AI & Agentic Systems' }).waitFor({ state: 'visible' });

    const showAllCerts = page.getByRole('button', { name: /Show All 13 Certifications/i });
    await showAllCerts.click();
    await page.getByText('Technical Support Fundamentals').waitFor({ state: 'visible' });

    // 5. PROJECTS MODULE
    console.log('[5/8] Testing Projects search, filters, view modes, and modals...');
    await page.goto(`${rootUrl}projects/`, { waitUntil: 'networkidle' });
    await assertNoOverflow(page, 'Projects desktop');
    await page.setViewportSize({ width: 1280, height: 800 });
    await assertNoOverflow(page, 'Projects laptop 1280px');
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoOverflow(page, 'Projects mobile');
    await page.setViewportSize({ width: 1440, height: 900 });
    const searchInput = page.getByLabel('Search projects');
    await searchInput.fill('LangGraph');
    await page.getByRole('link', { name: 'Job Hunter AI' }).first().waitFor();
    await page.getByRole('button', { name: 'Clear search' }).click();

    await page.getByRole('button', { name: /Mobile Application/i }).click();
    await page.getByRole('link', { name: 'Progress Tracker Mobile App' }).first().waitFor();
    await page.getByRole('button', { name: /Clear all filters/i }).click();

    await page.getByRole('button', { name: 'List view' }).click();
    await page.getByRole('button', { name: 'Grid view' }).click();

    await page.getByRole('button', { name: 'Quick view Job Hunter AI' }).click();
    await page.locator('[role="dialog"]').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });

    // 6. CASE STUDY ROUTE
    console.log('[6/8] Testing static Case Study page...');
    await page.locator('article', { hasText: 'Job Hunter AI' }).locator('a', { hasText: 'Case Study' }).first().click();
    await page.waitForURL('**/projects/job-hunter-ai/');
    await page.getByRole('heading', { name: 'Job Hunter AI', level: 1 }).waitFor();
    await page.getByText('SYSTEM ARCHITECTURE FLOW').waitFor();

    // 7. WRITING / BLOG MODULE
    console.log('[7/8] Testing Writing / Blog index, filter & TechArticle page...');
    await page.goto(`${rootUrl}blog/`, { waitUntil: 'networkidle' });
    await assertNoOverflow(page, 'Blog desktop');
    await page.getByRole('button', { name: 'Multi-Agent Systems' }).click();
    await page.getByRole('link', { name: /Designing an 8-Agent Pega-to-Camunda/i }).click();
    await page.waitForURL('**/blog/8-agent-pega-to-camunda-langgraph/');
    await page.getByRole('heading', { name: /Designing an 8-Agent Pega-to-Camunda/i, level: 1 }).waitFor();

    // 8. CONTACT & 404
    console.log('[8/8] Testing Contact & 404...');
    await page.goto(`${rootUrl}contact/`, { waitUntil: 'networkidle' });
    await assertNoOverflow(page, 'Contact desktop');
    await page.getByRole('button', { name: /Copy Email Address/i }).click();
    await page.getByRole('button', { name: /Email Copied/i }).waitFor();

    allow404 = true;
    await page.goto(`${rootUrl}does-not-exist-check/`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: '404' }).waitFor();
    allow404 = false;

    assert.equal(errors.length, 0, `Runtime browser errors captured:\n${errors.join('\n')}`);
    console.log('PASS: All 8 E2E modules verified cleanly in headless Chrome with 0 runtime errors.');
  } finally {
    await browser.close();
    if (server) server.close();
  }
}

run().catch((err) => {
  console.error('E2E FAILED:', err);
  process.exit(1);
});
