const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const vp of [{ n: 'desktop', w: 1440, h: 900 }, { n: 'mobile', w: 390, h: 844 }]) {
    const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h } });
    await ctx.addInitScript(() => {
      const add = () => {
        const s = document.createElement('style');
        s.textContent = 'html{scroll-behavior:auto!important}[data-mg-reveal]{opacity:1!important;transform:none!important;transition:none!important}';
        document.head.appendChild(s);
      };
      if (document.head) add(); else document.addEventListener('DOMContentLoaded', add, { once: true });
    });
    const p = await ctx.newPage();
    await p.goto('http://localhost:3003/facilities#emergency', { waitUntil: 'domcontentloaded' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1000);
    out.push(await p.evaluate((v) => {
      const el = document.getElementById('emergency');
      return { v, check: 'facilities#emergency', top: Math.round(el.getBoundingClientRect().top), expected: Math.round(parseFloat(getComputedStyle(el).scrollMarginTop)) };
    }, vp.n));

    await p.goto('http://localhost:3003/', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(700);
    const link = p.locator('a[href="/contact#finding-us"]').first();
    await link.scrollIntoViewIfNeeded();
    await link.click({ force: true });
    await p.waitForTimeout(900);
    out.push(await p.evaluate((v) => {
      const el = document.getElementById(location.hash.slice(1));
      return { v, check: 'footer directions click', url: location.pathname + location.hash, exists: Boolean(el), top: el ? Math.round(el.getBoundingClientRect().top) : null };
    }, vp.n));
    await ctx.close();
  }
  await b.close();
  console.log(JSON.stringify(out, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
