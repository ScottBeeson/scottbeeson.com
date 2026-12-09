// Run against the local preview, or set LETTER_URL to verify a deployment.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const url = process.env.LETTER_URL || 'http://127.0.0.1:8796/dearopenai/';
const output = process.env.QA_OUTPUT;

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    assert.equal((await page.goto(new URL('/dearopenai',url).href)).status(),200);
    assert.equal(new URL(page.url()).pathname,'/dearopenai/');
    await page.goto(new URL('/openlettertoopenai.html?source=legacy#gap-cloud',url).href);
    await page.waitForURL(current => current.pathname==='/dearopenai/' && current.search==='?source=legacy' && current.hash==='#gap-cloud');
    assert.equal(await page.locator('#gap-cloud').isVisible(),true);
    await page.goto(url);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://www.scottbeeson.com/dearopenai/');
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),'https://www.scottbeeson.com/dearopenai/');
    assert.equal(await page.locator('.hero .text-link').count(),0);
    assert.deepEqual(await page.locator('.home-diagram .node text').allTextContents(), ['Projects', 'Spaces', 'Dots', 'Codex', 'Hubs', 'Widgets', 'Visualizations']);
    assert.match(await page.locator('#page-title').textContent(), /Bring the pieces/);
    assert.equal((await page.locator('#disconnects-title').innerText()).replace(/\s+/g, ' '), 'Same app. Different capabilities.');
    const ids = await page.locator('[data-gap]').evaluateAll(links => links.map(link => link.dataset.gap));
    assert.deepEqual(ids, ['widgets', 'cloud', 'context', 'pages', 'history', 'tools', 'audio', 'library', 'reservations', 'reviews']);
    async function shot(selector, name) {
      if (!output) return;
      fs.mkdirSync(output, { recursive: true });
      await page.locator(selector).screenshot({ path: path.join(output, name + '.png') });
    }
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1100 });
      const problemLink=page.getByRole('navigation',{name:'Page navigation'}).getByRole('link',{name:'The problem',exact:true});
      assert.equal(await problemLink.isVisible(),true);
      await problemLink.click();
      assert.equal(new URL(page.url()).hash,'#disconnects');
      assert.equal(await page.locator('.masthead nav').evaluate(el=>el.scrollWidth<=el.clientWidth),true);
      for (const id of ids) {
        await page.locator(`[data-gap="${id}"]`).click();
        assert.equal(await page.locator('.gap-panel:not([hidden])').count(), 1);
        assert.equal(await page.locator(`#gap-${id}`).isVisible(), true);
        assert.equal(await page.locator(`[data-gap="${id}"]`).getAttribute('aria-current'), 'true');
        assert.equal(await page.evaluate(() => document.activeElement.id), `gap-${id}`);
        const disclosure = page.locator(`#gap-${id} .gap-sources`);
        await disclosure.locator('summary').click();
        assert.equal(await disclosure.getAttribute('open'), '');
        const sources = await disclosure.locator('li a').evaluateAll(links => links.map(link => ({href:link.href, target:link.target, rel:link.rel, label:link.textContent.trim()})));
        assert.ok(sources.length >= 2, `${id}: sources available`);
        assert.equal(new Set(sources.map(source => source.href)).size, sources.length, `${id}: no duplicate links`);
        assert.ok(sources.every(source => source.href.startsWith('https://') && source.target === '_blank' && source.rel.includes('noopener') && source.label.length > 10));
        const overflow = await page.evaluate(() => ({ page: document.documentElement.scrollWidth > innerWidth, panels: [...document.querySelectorAll('.gap-panel:not([hidden]), .gap-nav, .gap-route')].filter(el=>el.getClientRects().length).some(el=>el.scrollWidth>el.clientWidth+1) }));
        assert.deepEqual(overflow, { page: false, panels: false }, `${width}: ${id}`);
        if(width===1440 && id==='cloud') await shot('#gap-cloud', 'desktop-sources');
        if(width===390 && id==='library') await shot('#gap-library', 'mobile-sources');
        await disclosure.locator('summary').click();
        assert.equal(await disclosure.getAttribute('open'), null);
        if(width<=760) {
          await page.locator(`#gap-${id} .gap-back`).click();
          assert.equal(await page.evaluate(() => document.activeElement.id), 'gap-navigation');
        }
      }
      await page.locator('[data-gap="widgets"]').click();
      if(width===1440){ await shot('.masthead', 'desktop-menu'); await shot('.hero', 'desktop-hero'); await shot('#disconnects', 'desktop-gaps'); }
      if(width===390){ await shot('.masthead', 'mobile-menu'); await shot('.home-diagram', 'mobile-diagram'); await shot('#disconnects', 'mobile-gaps'); }
    }
    await page.setViewportSize({width:1440,height:1100});
    await page.locator('[data-gap="pages"]').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'gap-pages');
    await page.locator('#gap-pages .gap-sources summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#gap-pages .gap-sources').getAttribute('open'), '');
    await page.keyboard.press('Space');
    assert.equal(await page.locator('#gap-pages .gap-sources').getAttribute('open'), null);
    await page.goto(url+'#gap-reviews');
    assert.equal(await page.locator('#gap-reviews').isVisible(),true);
    await page.reload();
    assert.equal(await page.locator('#gap-reviews').isVisible(),true);
    await page.locator('.disconnects-bottom a').click();
    assert.equal(new URL(page.url()).hash,'#concept');
    await page.locator('#project-navigation [data-project="car"]').click();
    assert.equal(await page.locator('.space-document .wiki-table').count(),3);
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.gap-panel').evaluateAll(panels=>panels.every(panel=>getComputedStyle(panel).display!=='none')),true);
    assert.equal(await page.locator('.gap-source-content').evaluateAll(lists=>lists.every(list=>list.getBoundingClientRect().height>0)),true,'Sources remain readable in print');
    const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const plain=await noJS.newPage();
    await plain.goto(new URL('/openlettertoopenai.html',url).href);
    await plain.waitForURL(current => current.pathname==='/dearopenai/');
    assert.equal(await plain.locator('.gap-panel').evaluateAll(panels=>panels.every(panel=>!panel.hidden)),true);
    await plain.locator('[data-gap="history"]').click();
    assert.equal(new URL(plain.url()).hash,'#gap-history');
    // Poll from Node: the no-JavaScript context cannot run in-page timer callbacks.
    let anchorReached = false;
    for (let attempt = 0; attempt < 50; attempt++) {
      anchorReached = await plain.evaluate(() => {
        const panel = document.getElementById('gap-history');
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + parseFloat(getComputedStyle(panel).scrollMarginTop);
        return Math.abs(panel.getBoundingClientRect().top - offset) < 2;
      });
      if (anchorReached) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.equal(anchorReached, true, 'Native anchor reaches the panel without JavaScript');
    await plain.locator('#gap-history .gap-sources summary').click();
    assert.equal(await plain.locator('#gap-history .gap-sources li a').first().isVisible(),true);
    assert.equal(await plain.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.deepEqual(errors,[]);
    console.log('Short URL, legacy redirect with query/hash, canonical metadata and visible Problem navigation; ten capability gaps and source disclosures at 1440/1024/768/390/320px; safe external links; mobile return navigation; keyboard focus; deep links; concept link; no horizontal overflow; reduced motion; print and no-JavaScript reading/redirect; no browser errors. Passed.');
    await noJS.close();
    await context.close();
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exit(1);});
