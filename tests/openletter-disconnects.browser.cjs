// Run against the local preview, or set LETTER_URL to verify a deployment.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const url = process.env.LETTER_URL || 'http://127.0.0.1:8796/openlettertoopenai.html';
const output = process.env.QA_OUTPUT;

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(url);
    assert.deepEqual(await page.locator('.home-diagram .node text').allTextContents(), ['Projects', 'Spaces', 'Dots', 'Codex', 'Hubs', 'Widgets', 'Visualizations']);
    assert.match(await page.locator('#page-title').textContent(), /Bring the pieces/);
    const ids = await page.locator('[data-gap]').evaluateAll(links => links.map(link => link.dataset.gap));
    assert.equal(ids.length, 6);
    async function shot(selector, name) {
      if (!output) return;
      fs.mkdirSync(output, { recursive: true });
      await page.locator(selector).screenshot({ path: path.join(output, name + '.png') });
    }
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1100 });
      for (const id of ids) {
        await page.locator(`[data-gap="${id}"]`).click();
        assert.equal(await page.locator('.gap-panel:not([hidden])').count(), 1);
        assert.equal(await page.locator(`#gap-${id}`).isVisible(), true);
        assert.equal(await page.locator(`[data-gap="${id}"]`).getAttribute('aria-current'), 'true');
        assert.equal(await page.evaluate(() => document.activeElement.id), `gap-${id}`);
        const overflow = await page.evaluate(() => ({ page: document.documentElement.scrollWidth > innerWidth, panels: [...document.querySelectorAll('.gap-panel:not([hidden]), .gap-nav, .gap-route')].filter(el=>el.getClientRects().length).some(el=>el.scrollWidth>el.clientWidth+1) }));
        assert.deepEqual(overflow, { page: false, panels: false }, `${width}: ${id}`);
      }
      await page.locator('[data-gap="widgets"]').click();
      if(width===1440){ await shot('.hero', 'desktop-hero'); await shot('#disconnects', 'desktop-gaps'); }
      if(width===390){ await shot('.home-diagram', 'mobile-diagram'); await shot('#disconnects', 'mobile-gaps'); }
    }
    await page.setViewportSize({width:1440,height:1100});
    await page.locator('[data-gap="pages"]').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'gap-pages');
    await page.goto(url+'#gap-cloud');
    assert.equal(await page.locator('#gap-cloud').isVisible(),true);
    await page.reload();
    assert.equal(await page.locator('#gap-cloud').isVisible(),true);
    await page.locator('.disconnects-bottom a').click();
    assert.equal(new URL(page.url()).hash,'#concept');
    await page.locator('#project-navigation [data-project="car"]').click();
    assert.equal(await page.locator('.space-document .wiki-table').count(),3);
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.gap-panel').evaluateAll(panels=>panels.every(panel=>getComputedStyle(panel).display!=='none')),true);
    const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const plain=await noJS.newPage();
    await plain.goto(url);
    assert.equal(await plain.locator('.gap-panel').evaluateAll(panels=>panels.every(panel=>!panel.hidden)),true);
    await plain.locator('[data-gap="history"]').click();
    assert.equal(new URL(plain.url()).hash,'#gap-history');
    assert.equal(await plain.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.deepEqual(errors,[]);
    console.log('Seven labeled diagram nodes; all six gap selections at 1440/1024/768/390/320px; keyboard focus; deep links; concept link; no horizontal overflow; reduced motion; all panels in print and without JavaScript; no browser errors. Passed.');
    await noJS.close();
    await context.close();
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exit(1);});
