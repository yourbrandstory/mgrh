const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('http://localhost:3003/facilities', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(1500);
  const data = await p.evaluate(() => ({
    ids: [...document.querySelectorAll('[id]')].map((e) => e.id).filter(Boolean),
    jumps: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')),
    titles: [...document.querySelectorAll('section[id] h2')].map((h) => h.textContent.trim()),
  }));
  console.log(JSON.stringify(data, null, 2));
  await b.close();
})();
