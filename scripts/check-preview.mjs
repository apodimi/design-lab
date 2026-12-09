// Browser smoke check for the optional shell; run with Playwright installed.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../assets/preview-shell/', import.meta.url));
const artifacts = fileURLToPath(new URL('../output/preview-check/', import.meta.url));
await mkdir(artifacts, { recursive: true });
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(resolve(root) + sep)) { response.writeHead(403).end(); return; }
    const content = await readFile(file);
    const type = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[extname(file)] || 'application/octet-stream';
    response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' }).end(content);
  } catch { response.writeHead(404).end(); }
});
await new Promise(ready => server.listen(0, '127.0.0.1', ready));
const base = `http://127.0.0.1:${server.address().port}/`;
let browser;
try {
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base);
  const preview = page.frameLocator('#preview');
  await preview.locator('#action').waitFor();
  assert.equal(await page.locator('#prev').isDisabled(), true);
  assert.match(await page.locator('#counter').textContent(), /1 \/ 2/);
  await page.locator('#next').click();
  assert.equal(await page.locator('#next').isDisabled(), true);
  assert.match(await page.locator('#preview').getAttribute('src'), /view=grid/);
  await page.locator('#mobile').click();
  assert.equal(await page.locator('#preview').evaluate(e => Math.round(e.getBoundingClientRect().width)), 390);
  await page.locator('#desktop').click();
  assert.equal(await page.locator('#preview').evaluate(e => Math.round(e.getBoundingClientRect().width)), 1440);
  await page.locator('#choose').click();
  await page.locator('#details').click();
  assert.equal(await page.locator('#panel').evaluate(e => e.open), true);
  await page.locator('#comment').fill('Specific feedback · Ελληνικά');
  await page.locator('#keep').fill('Keep the interaction, change the appearance.');
  await page.locator('#like').click();
  await page.locator('#compareSelect').selectOption('example-list');
  assert.equal(await page.locator('#comparison').isVisible(), true);
  await page.locator('#closePanel').click();
  await page.screenshot({ path: resolve(artifacts, 'desktop-comparison.png') });
  await page.locator('#details').click();
  await page.locator('#restart').click();
  assert.equal(await page.locator('#comparison').isVisible(), false);
  assert.equal(await page.locator('#desktop').getAttribute('aria-pressed'), 'true');
  await page.locator('#allDirections button').nth(1).click();
  assert.equal(await page.locator('#comment').inputValue(), 'Specific feedback · Ελληνικά');
  assert.equal(await page.locator('#like').getAttribute('aria-pressed'), 'true');
  await page.reload();
  assert.equal(await page.locator('#choose').getAttribute('aria-pressed'), 'true');
  await page.locator('#details').click();
  assert.equal(await page.locator('#keep').inputValue(), 'Keep the interaction, change the appearance.');
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#export').click();
  const download = await downloadPromise;
  await download.saveAs(resolve(artifacts, 'review.txt'));
  assert.match(await readFile(resolve(artifacts, 'review.txt'), 'utf8'), /Specific feedback · Ελληνικά/);
  await page.locator('#closePanel').click();
  await preview.locator('#action').click();
  assert.equal(await preview.locator('#actionStatus').textContent(), 'Local demo action complete.');
  await page.locator('#details').click();
  await page.locator('#restart').click();
  await page.locator('#closePanel').click();
  await preview.locator('#action').waitFor();
  assert.equal(await preview.locator('#actionStatus').textContent(), '');
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `shell overflow at ${width}`);
    assert.equal(await page.locator('#preview').evaluate(e => Math.round(e.getBoundingClientRect().width)), width);
    await preview.locator('[data-design-lab-clearance]').waitFor();
    await page.waitForFunction(() => {
      const spacer = document.querySelector('#preview').contentDocument.querySelector('[data-design-lab-clearance]');
      return spacer.offsetHeight >= innerHeight - document.querySelector('.navigator').getBoundingClientRect().top;
    });
    await page.screenshot({ path: resolve(artifacts, `preview-${width}.png`) });
  }
  await page.locator('#details').click();
  await page.locator('#compareSelect').selectOption('example-grid');
  await page.locator('#closePanel').click();
  const bounds = await page.locator('.frame-wrap').evaluateAll(elements => elements.map(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width }; }));
  assert.equal(bounds[0].x, bounds[1].x);
  assert.ok(bounds[1].y > bounds[0].y, 'mobile comparison must stack');
  const blocked = await browser.newContext();
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException('Storage blocked', 'SecurityError'); };
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(base);
  await blockedPage.locator('#details').click();
  assert.match(await blockedPage.locator('#saved').textContent(), /Session only/);
  await blockedPage.locator('#comment').fill('Still editable');
  assert.equal(await blockedPage.locator('#comment').inputValue(), 'Still editable');
  const corrupt = await browser.newContext();
  await corrupt.addInitScript(() => localStorage.setItem('design-lab-shell-example-v1', '{invalid'));
  const corruptPage = await corrupt.newPage();
  await corruptPage.goto(base);
  await corruptPage.locator('#details').click();
  assert.doesNotMatch(await corruptPage.locator('#saved').textContent(), /Session only/);
  await page.goto(base + 'example.html');
  assert.equal(await page.locator('[data-design-lab-clearance]').count(), 0, 'standalone page is unchanged');
  assert.deepEqual(errors, []);
  console.log('PASS: navigation, full-page/mobile/stacked comparison, review persistence, selection, restart, export, primary example action, clearance, blocked/corrupt storage and standalone bridge.');
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
