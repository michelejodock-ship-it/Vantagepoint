// Accessibility check: runs axe-core (WCAG 2.0/2.1 A and AA, plus best
// practices) on every built page at desktop and 320 px phone width, and flags
// sideways scrolling. Run after `npm run build`:  node scripts/a11y-check.cjs
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions;
// elsewhere: npm i -D playwright && npx playwright install chromium).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js', { paths: [root] }), 'utf8');
const pages = fs.readdirSync(dist).filter((f) => f.endsWith('.html'));
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const vp of [{ name: 'desktop', width: 1280, height: 900 }, { name: 'phone', width: 320, height: 700 }]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    for (const file of pages) {
      await page.goto('file://' + path.join(dist, file), { waitUntil: 'load' });
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > vp.width) { problems++; console.log(`${vp.name} ${file}: scrolls sideways (${sw}px wide)`); }
      await page.addScriptTag({ content: axe });
      const r = await page.evaluate((t) => axe.run(document, { runOnly: { type: 'tag', values: t } }), tags);
      for (const v of r.violations) {
        problems++;
        console.log(`${vp.name} ${file}: [${v.impact}] ${v.id} - ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0].target.join(' ')}`);
      }
    }
  }
  await browser.close();
  console.log(problems ? `\n${problems} problem(s) found.` : `No accessibility violations on ${pages.length} pages.`);
  process.exit(problems ? 1 : 0);
})();
