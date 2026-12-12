const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const artifacts = process.env.BRIEF_ARTIFACTS || path.resolve(__dirname,'../output/brief-check');
fs.mkdirSync(artifacts,{recursive:true});
(async () => {
  const {createBriefServer} = await import('./serve-brief.mjs');
  const {server,url} = await createBriefServer({port:0});
  const site = url.slice(0,-1);
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
  try {
    for (const width of [1440,390,320]) {
      const context = await browser.newContext({viewport:{width,height:900},acceptDownloads:true}); const page = await context.newPage(); const errors = [];
      page.on('pageerror',error => errors.push(error.message));
      await page.goto(site + '/'); await page.locator('#name').waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.equal(await page.locator('#name').inputValue(),'');
      assert(!(await page.locator('body').innerText()).includes('Στρατηγού'));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({path:`${artifacts}/brief-wizard-start-${width}.png`,fullPage:true});
      await page.locator('#next').click(); assert.equal(await page.locator('#step-position').textContent(),'Step 1 of 8');
      await page.locator('#name').fill('Community guide <img src=x onerror=alert(1)>');
      await page.locator('#description').fill('A guide to independent businesses and local history.');
      await page.locator('#startingPoint').selectOption('A completely new project'); assert(await page.locator('#existingUrl').isHidden());
      await page.locator('#startingPoint').selectOption('A redesign of something existing'); await page.locator('#existingUrl').fill('https://example.com/');
      await page.locator('#next').click(); await page.locator('#goal').fill('Help people find a local business and visit it.'); await page.locator('#audience').fill('Residents and first-time visitors.'); await page.locator('#next').click();
      await page.locator('#pages').fill('Home, directory, map, business detail, news.'); await page.locator('#directions').selectOption('10 directions'); await page.locator('#next').click();
      await page.locator('#languages').fill('English and Greek');
      await page.locator('#assets').setInputFiles({name:'λογότυπο.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><title>Original asset</title></svg>')});
      await page.locator('.asset-list li').waitFor();
      await page.reload(); await page.locator('.asset-list li').waitFor(); assert(!(await page.locator('.asset-list').innerText()).includes('Reattach'));
      await page.locator('#next').click(); await page.locator('#add-reference').click();
      await page.locator('#ref-url-0').fill('https://www.visitstockholm.com/'); await page.locator('#ref-role-0').selectOption('Navigation or user experience'); await page.locator('#ref-like-0').fill('Clear categories and useful local guides.'); await page.locator('#ref-adapt-0').fill('Keep the neighbourhood focus and use our own imagery.');
      await page.locator('#add-reference').click(); await page.locator('#ref-url-1').fill('javascript:alert(1)'); assert.equal(await page.locator('.reference-url-hint a').count(),1);
      await page.locator('[data-remove-reference="1"]').click();
      await page.screenshot({path:`${artifacts}/brief-wizard-references-${width}.png`,fullPage:true});
      await page.locator('#next').click(); await page.locator('#typography').fill('Compare several suitable families.'); await page.locator('#next').click(); await page.locator('#deliverables').fill('Full-page interactive design directions.'); await page.locator('#next').click();
      assert.equal(await page.locator('main img').count(),0,'User text must not render as HTML');
      const exported = page.waitForEvent('download'); await page.locator('[data-export="json"]').click(); const jsonFile = await exported; const data = JSON.parse(fs.readFileSync(await jsonFile.path(),'utf8'));
      assert.equal(data.kind,'design-lab-brief'); assert.equal(data.answers.directions,'10 directions'); assert.equal(data.references.length,1); assert.equal(data.assets.length,1); assert.equal(data.assets[0].missing,false);
      const zipped = page.waitForEvent('download'); await page.locator('[data-export="zip"]').click(); const zip = await zipped; await zip.saveAs(`${artifacts}/brief-package-${width}.zip`);
      for (let step = 0; step < 8; step++) { await page.locator(`[data-step="${step}"]`).first().click(); assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false,`Overflow at ${width}px step ${step + 1}`); }
      await page.locator('#back').click(); await page.reload(); await page.locator('#deliverables').waitFor(); assert.equal(await page.locator('#deliverables').inputValue(),'Full-page interactive design directions.');
      await page.locator('[data-step="7"]').first().click(); await page.locator('main [data-reset]').click(); await page.locator('[data-dismiss]').click(); assert.equal(await page.locator('dialog').evaluate(el => el.open),false);
      await page.locator('main [data-reset]').click(); await page.locator('[data-confirm-reset]').click(); assert.equal(await page.locator('#name').inputValue(),'');
      assert.deepEqual(errors,[]); console.log(`PASS ${width}px: blank English intake, validation, all sections, references, asset persistence, ZIP/JSON, reload, reset, no overflow.`); await context.close();
    }
    const blocked = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await blocked.addInitScript(() => { Object.defineProperty(window,'localStorage',{get(){throw Error('Blocked')}}); Object.defineProperty(window,'indexedDB',{get(){throw Error('Blocked')}}); });
    await blocked.goto(site + '/'); await blocked.locator('#name').waitFor(); assert((await blocked.locator('#save-status').innerText()).includes('unavailable'));
    await blocked.locator('[data-step="3"]').click(); await blocked.locator('#assets').setInputFiles({name:'notes.txt',mimeType:'text/plain',buffer:Buffer.from('Session-only material')}); await blocked.locator('.asset-list li').waitFor(); assert((await blocked.locator('#asset-status').innerText()).includes('this tab only'));
    await blocked.locator('[data-step="7"]').first().click(); const download = blocked.waitForEvent('download'); await blocked.locator('[data-export="zip"]').click(); await (await download).saveAs(path.join(artifacts,'brief-package-no-storage.zip')); await blocked.close();
    const corrupt = await browser.newPage();
    await corrupt.addInitScript(() => localStorage.setItem('design-lab:design-brief:v1','{invalid'));
    await corrupt.goto(site + '/'); await corrupt.locator('#name').waitFor(); assert.equal(await corrupt.locator('#name').inputValue(),''); await corrupt.close();
    const unavailable = await browser.newPage(); await unavailable.route('**/questions.json',route => route.fulfill({status:404,body:'Not found'}));
    await unavailable.goto(site + '/'); await unavailable.locator('.error-box').waitFor(); assert(await unavailable.locator('#next').isDisabled()); await unavailable.close();
    assert.equal((await fetch(site + '/questions.json')).status,200);
    assert.equal((await fetch(site + '/SKILL.md')).status,404);
    assert.equal((await fetch(site + '/%2e%2e%2fSKILL.md')).status,404);
    assert.equal((await fetch(site + '/', {method:'POST'})).status,405);
    console.log('PASS: blocked storage, reduced motion, corrupted drafts, unavailable questions and scoped local server.');
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => {console.error(error);process.exit(1);});
