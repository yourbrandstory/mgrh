const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3003';
const OUT = path.join(process.cwd(), '.tmp-resp', 'post-fixes');
fs.mkdirSync(OUT, { recursive: true });

const pages = ['/', '/about', '/facilities', '/doctors', '/programmes', '/support', '/contact'];
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const anchors = [
  '/#top',
  '/about#who', '/about#history', '/about#vision', '/about#why', '/about#location',
  '/facilities#emergency', '/facilities#consult', '/facilities#diagnostics',
  '/facilities#surgery', '/facilities#mother', '/facilities#wards',
  '/doctors#team',
  '/programmes#programmes',
  '/programmes#grp-mother-child-health',
  '/programmes#grp-communicable-disease-control',
  '/programmes#grp-non-communicable-disease-prevention',
  '/programmes#grp-community-outreach',
  '/support#donate', '/support#volunteer',
  '/contact#finding-us',
];

const slug = (p) => p === '/' ? 'home' : p.slice(1).replace(/[^a-z0-9]+/g, '-');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const report = { screenshots: [], anchors: [], links: [], consoleErrors: [] };

  for (const vp of viewports) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => report.consoleErrors.push(`${vp.name} pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') report.consoleErrors.push(`${vp.name} console: ${m.text()}`);
    });

    for (const p of pages) {
      const response = await page.goto(BASE + p, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(1400);
      const info = await page.evaluate(() => {
        const d = document.documentElement;
        const banner = document.querySelector('.sitePageBanner');
        const h1 = document.querySelector('main h1');
        const cs = h1 ? getComputedStyle(h1) : null;
        return {
          readyState: document.readyState,
          textLength: document.body.innerText.length,
          overflowX: Math.max(0, d.scrollWidth - window.innerWidth),
          bannerHeight: banner ? Math.round(banner.getBoundingClientRect().height) : null,
          h1: h1 ? h1.textContent.trim().replace(/\s+/g, ' ').slice(0, 90) : null,
          h1Size: cs ? cs.fontSize : null,
          headerH: getComputedStyle(d).getPropertyValue('--header-height').trim(),
        };
      });
      const file = path.join(OUT, `${slug(p)}-${vp.name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      report.screenshots.push({ viewport: vp.name, path: file, url: p, status: response.status(), ...info });
    }

    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1400);
    const band = page.locator('[data-sec="numbers"]');
    const bandFile = path.join(OUT, `numbers-${vp.name}.png`);
    await band.screenshot({ path: bandFile });
    const bandInfo = await band.evaluate((el) => {
      const cards = [...el.querySelectorAll('[class*="glanceGrid"] > *')];
      const r = el.getBoundingClientRect();
      return {
        height: Math.round(r.height),
        columns: cards.map((c) => Math.round(c.getBoundingClientRect().top)),
        cardCount: cards.length,
        labels: cards.map((c) => c.innerText.replace(/\s+/g, ' ').trim()),
        dividerColors: cards.slice(1).map((c) => getComputedStyle(c).borderLeftColor),
        dividerWidths: cards.slice(1).map((c) => getComputedStyle(c).borderLeftWidth),
      };
    });
    report.screenshots.push({ viewport: vp.name, path: bandFile, url: '/ (numbers band)', ...bandInfo });

    const linkInfo = await page.evaluate(() => {
      const pick = (sel) => [...document.querySelectorAll(sel)].map((a) => ({ text: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 60), href: a.getAttribute('href') }));
      return {
        readMore: pick('a[href="/about#who"]'),
        facilityCards: pick('a[href^="/facilities#"]'),
        getDirections: pick('a[href="/contact#finding-us"]'),
      };
    });
    report.links.push({ viewport: vp.name, ...linkInfo });

    for (const href of anchors) {
      await page.goto(BASE + href, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(900);
      const id = href.split('#')[1];
      const info = await page.evaluate((hashId) => {
        const el = document.getElementById(hashId);
        if (!el) return { exists: false };
        const r = el.getBoundingClientRect();
        return {
          exists: true,
          top: Math.round(r.top),
          height: Math.round(r.height),
          scrollMarginTop: getComputedStyle(el).scrollMarginTop,
          hash: location.hash,
        };
      }, id);
      report.anchors.push({ viewport: vp.name, href, ...info });
    }

    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));

  const pagesByVp = {};
  for (const s of report.screenshots) {
    if (!s.h1) continue;
    pagesByVp[s.viewport] ||= [];
    pagesByVp[s.viewport].push(`${s.url} banner=${s.bannerHeight} h1=${s.h1Size} overflow=${s.overflowX}`);
  }
  const anchorProblems = report.anchors.filter((a) => !a.exists || a.top < 0 || a.top > 260);
  console.log(JSON.stringify({
    pages: pagesByVp,
    numberBands: report.screenshots.filter((s) => s.labels),
    links: report.links,
    anchorProblems,
    anchorCount: report.anchors.length,
    consoleErrors: report.consoleErrors,
    reportFile: path.join(OUT, 'report.json'),
  }, null, 2));
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
