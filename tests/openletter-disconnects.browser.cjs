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
    assert.deepEqual(ids, ['widgets', 'cloud', 'context', 'pages', 'history', 'audio', 'library', 'reservations', 'reviews']);
    assert.deepEqual(await page.locator('.masthead nav a').allTextContents(), ['The letter','The problem','The idea','The request']);
    for (const [id,label] of [['letter','The letter'],['disconnects','The problem'],['concept','The idea'],['request','The request']]) {
      assert.equal((await page.locator(`#${id} .eyebrow`).first().textContent()).trim(),label);
    }
    assert.equal(await page.locator('#request h2').count(),1);
    assert.equal(await page.locator('#request .request-list article').count(),3);
    const sources = await page.locator('.gap-sources li a').evaluateAll(links=>links.map(link=>link.href));
    assert.equal(sources.length,38);
    assert.equal(new Set(sources).size,36);
    const examples = {
      widgets: ['.dot-answer', 'A visual answer'], cloud: ['.settings-grid', 'Capabilities follow'],
      context: ['.dot-answer', 'A visual answer'], pages: ['.wiki-detail', 'discussion lives'],
      history: ['.chat-list', 'whole conversation'], audio: ['.wiki-detail', 'discussion lives'],
      library: ['.voice-preview', 'Speak with'], reservations: ['.reservation-options', 'Results belong'],
      reviews: ['.review-diff', 'Review without']
    };
    async function shot(selector, name) {
      if (!output) return;
      fs.mkdirSync(output, { recursive: true });
      await page.locator(selector).screenshot({ path: path.join(output, name + '.png') });
    }
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1100 });
      for (const id of ['letter','disconnects','concept','request']) {
        await page.locator(`.masthead nav a[href="#${id}"]`).click();
        assert.equal(new URL(page.url()).hash,`#${id}`);
      }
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
        assert.deepEqual(await page.locator(`#gap-${id} .gap-availability`).allTextContents(),['Where it works','Where it’s missing']);
        await page.locator(`#gap-${id} [data-concept-example]`).click();
        assert.equal(await page.locator(examples[id][0]).isVisible(),true,`${id}: matching example`);
        assert.match(await page.locator('#tip-title').textContent(),new RegExp(examples[id][1]));
        assert.equal(await page.evaluate(()=>document.activeElement.id),'app-content');
        assert.equal(await page.locator('.proposed-label').isVisible(),true,'Concept badge stays visible');
        assert.equal(await page.locator('#app-content').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true,`${width}: ${id} concept overflow`);
        if(id==='widgets') assert.equal(await page.locator('.dot-answer .wiki-preview').evaluate(el=>el.getBoundingClientRect().top < document.getElementById('app-content').getBoundingClientRect().bottom-50),true,`${width}: Dot shows its visual without scrolling`);
        if(id==='context') assert.equal(await page.locator('[data-dot-context="budget"]').getAttribute('aria-pressed'),'true');
        if(width===1440 && ['widgets','library','reviews'].includes(id)) await shot('#explorer',`desktop-concept-${id}`);
        if(width===390 && ['widgets','reservations'].includes(id)) await shot('#explorer',`mobile-concept-${id}`);
        if(width<=760) {
          await page.locator(`#gap-${id} .gap-back`).click();
          assert.equal(await page.evaluate(() => document.activeElement.id), 'gap-navigation');
        }
      }
      await page.locator('[data-gap="widgets"]').click();
      if(width===1440){ await shot('.masthead', 'desktop-menu'); await shot('.hero', 'desktop-hero'); await shot('#disconnects', 'desktop-gaps'); }
      if(width===390){ await shot('.masthead', 'mobile-menu'); await shot('.home-diagram', 'mobile-diagram'); await shot('#disconnects', 'mobile-gaps'); }
      if(width===1440 || width===390){ await shot('#letter',`${width}-letter`); await shot('#request',`${width}-request`); }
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
    await page.locator('#gap-reviews [data-concept-example]').click();
    assert.equal(await page.locator('.review-diff').isVisible(),true);
    await page.locator('.connected-example [data-card="0"]').click();
    assert.equal(await page.locator('.wiki-detail>h4').textContent(),'Morrow — site preview');
    await page.locator('.capability-link[data-view="review"]').click();
    assert.equal(await page.locator('.capability-link[data-view="review"]').getAttribute('aria-current'),'page');
    await page.locator('.connected-example [data-chat="2"]').click();
    assert.equal(await page.locator('.chat-heading h4').textContent(),'Refine the mobile layout');
    await page.locator('[data-gap="library"]').click();
    await page.locator('#gap-library [data-concept-example]').click();
    await page.locator('.connected-example [data-source="0"]').click();
    assert.equal(await page.locator('.artifact-surface>h4').textContent(),'Trip notes.md');
    await page.locator('.capability-link[data-view="reservations"]').click();
    await page.locator('.connected-example [data-card="1"]').click();
    assert.equal(await page.locator('.wiki-detail>h4').textContent(),'Five days, loosely planned');
    await page.locator('#project-navigation [data-project="car"]').click();
    assert.equal(await page.locator('.space-document .wiki-table').count(),3);
    assert.equal(await page.locator('.wiki-preview').first().evaluate(el=>el.getBoundingClientRect().top < document.getElementById('app-content').getBoundingClientRect().bottom-50),true,'Overview shows its first visual without scrolling');
    await page.setViewportSize({width:390,height:900});
    await page.waitForFunction(()=>document.getElementById('tip-copy').textContent.includes('Open Projects'));
    assert.match(await page.locator('#tip-copy').textContent(),/Open Projects/);
    await page.setViewportSize({width:1440,height:1100});
    await page.waitForFunction(()=>document.getElementById('tip-copy').textContent.includes('sidebar'));
    assert.match(await page.locator('#tip-copy').textContent(),/sidebar/);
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
    console.log('Short URL, legacy redirect with query/hash, canonical metadata and four matching section identities; nine capability gaps and 36 distinct sources at 1440/1024/768/390/320px; safe external links; mobile return navigation; keyboard focus; deep links; relevant concept link; no horizontal overflow; reduced motion; print and no-JavaScript reading/redirect; no browser errors. Passed.');
    await noJS.close();
    await context.close();
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exit(1);});
