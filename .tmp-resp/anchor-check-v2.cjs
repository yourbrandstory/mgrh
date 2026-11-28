const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3003';
const OUT = path.join(process.cwd(), '.tmp-resp', 'post-fixes');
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
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

(async () => {
  const browser = await chromium.launch();
  const results = [];
  for (const vp of viewports) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    await ctx.addInitScript(() => {
      const install = () => {
        const s = document.createElement('style');
        s.textContent = 'html{scroll-behavior:auto !important}[data-mg-reveal]{opacity:1 !important;transform:none !important;transition:none !important}';
        document.head.appendChild(s);
      };
      if (document.head) install();
      else document.addEventListener('DOMContentLoaded', install, { once: true });
    });
    const page = await ctx.newPage();
    for (const href of anchors) {
      const id = href.split('#')[1];
      await page.goto(BASE + href, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      const info = await page.evaluate((hashId) => {
        const el = document.getElementById(hashId);
        if (!el) return { exists: false };
        const r = el.getBoundingClientRect();
        const smt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        return {
          exists: true,
          top: Math.round(r.top),
          expected: Math.round(smt),
          delta: Math.round(r.top - smt),
          scrollY: Math.round(window.scrollY),
          hash: location.hash,
        };
      }, id);
      results.push({ viewport: vp.name, href, ...info });
    }

    const clickChecks = [
      { name: 'Home Read More', path: '/', selector: 'a[href="/about#who"]' },
      { name: 'Footer Get Directions', path: '/', selector: 'a[href="/contact#finding-us"]' },
      { name: 'Home facility card', path: '/', selector: 'a[href="/facilities#wards"]' },
    ];
    for (const c of clickChecks) {
      await page.goto(BASE + c.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(600);
      const link = page.locator(c.selector).first();
      await link.scrollIntoViewIfNeeded();
      await link.click({ force: true });
      await page.waitForTimeout(1200);
      const info = await page.evaluate(() => {
        const id = location.hash.slice(1);
        const el = document.getElementById(id);
        return {
          url: location.pathname + location.hash,
          exists: Boolean(el),
          top: el ? Math.round(el.getBoundingClientRect().top) : null,
        };
      });
      results.push({ viewport: vp.name, href: `${c.name} (click)`, ...info });
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'anchor-report-v2.json'), JSON.stringify(results, null, 2));
  const bad = results.filter((r) => r.exists === false || (r.delta !== undefined && Math.abs(r.delta) > 6));
  console.log(JSON.stringify({ total: results.length, bad, reportFile: path.join(OUT, 'anchor-report-v2.json') }, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
