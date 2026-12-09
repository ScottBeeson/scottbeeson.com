// Run with Playwright available and the public site served on loopback.
// Optional: LETTER_URL and QA_OUTPUT (screenshots go in that temp folder).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const url = process.env.LETTER_URL || 'http://127.0.0.1:8796/dearopenai/';
const output = process.env.QA_OUTPUT;

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1600, height: 1100 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    assert.equal((await page.goto(url)).status(), 200);
    assert.equal(await page.locator('.references, #journey-panel').count(), 0);
    assert.equal(await page.locator('#explorer a[href*="github.com"]').count(), 0);
    const projects = await page.locator('#project-navigation [data-project]').evaluateAll(nodes => nodes.map(node => ({ id: node.dataset.project, name: node.querySelector('span:nth-child(2)').textContent })));
    assert.equal(projects.length, 12);
    async function navigate(id) {
      const menu = page.locator('#mobile-projects');
      if (await menu.isVisible() && await menu.getAttribute('aria-expanded') === 'false') await menu.click();
      await page.locator(`#project-navigation [data-project="${id}"]`).click();
      if (!await menu.isVisible()) {
        const visible = await page.evaluate(() => {
          const nav = document.getElementById('project-navigation').getBoundingClientRect();
          const current = document.querySelector('.project-nav.selected').getBoundingClientRect();
          return current.top >= nav.top-1 && current.bottom <= nav.bottom+1;
        });
        assert.equal(visible, true, 'Selected project must remain visible in its sidebar.');
      }
    }
    async function noOverflow(label) {
      const widths = await page.evaluate(() => {
        const app = document.getElementById('app-content');
        return { page: [document.documentElement.scrollWidth, innerWidth], app: [app.scrollWidth, app.clientWidth] };
      });
      assert.ok(widths.page[0] <= widths.page[1], `${label}: page overflow ${JSON.stringify(widths)}`);
      assert.ok(widths.app[0] <= widths.app[1]+1, `${label}: app overflow ${JSON.stringify(widths)}`);
    }
    async function shot(name) {
      if (!output) return;
      fs.mkdirSync(output, { recursive: true });
      await page.locator('#explorer').screenshot({ path: path.join(output, name + '.png') });
    }
    let sourceCount = 0;
    for (const project of projects) {
      await navigate(project.id);
      assert.equal(await page.locator('#screen-title').textContent(), project.name);
      const cards = await page.locator('.wiki-open-page').count();
      assert.equal(cards, 3);
      assert.equal(await page.locator('.space-document .wiki-table').count(), 3);
      assert.equal(await page.locator('.space-rail .wiki-page-link').count(), 3);
      await noOverflow(project.name);
      for (let i=0; i<cards; i++) {
        await page.locator(`.wiki-open-page[data-card="${i}"]`).click();
        assert.equal(await page.locator('.artifact-surface').isVisible(), true);
        assert.equal(await page.locator('.page-conversation').isVisible(), true);
        assert.equal(await page.locator('.wiki-detail .wiki-table tbody tr').count() >= 3, true);
        assert.equal(await page.locator('.wiki-linked-material .wiki-page-link').count(), 3);
        await page.locator('.artifact-location [data-view="overview"]').click();
      }
      await page.locator('[data-view="conversations"]').click();
      await page.locator('.chat-list [data-chat="0"]').click();
      assert.match(await page.locator('.chat-workspace').textContent(), new RegExp(project.name));
      await page.locator('.inline-artifact').click();
      assert.equal(await page.locator('.artifact-surface').isVisible(), true);
      await page.locator('.page-conversation [data-chat]').click();
      assert.equal(await page.locator('.chat-workspace').isVisible(), true);
      await page.locator('[data-view="sources"]').click();
      const sources = await page.locator('[data-source]').count();
      sourceCount += sources;
      for (let i=0; i<sources; i++) {
        await page.locator(`[data-source="${i}"]`).click();
        assert.equal(await page.locator('.artifact-surface').isVisible(), true);
        await page.locator('.artifact-location [data-view="sources"]').click();
      }
      await page.locator('#project-settings').click();
      assert.equal(await page.locator('.instruction-quote').isVisible(), true);
    }
    results.push(`All 12 dashboards: all 36 pages, inline conversations, conversation-to-page links, all ${sourceCount} source previews and project settings passed.`);
    await navigate('car');
    await page.locator('.wiki-index summary').click();
    await page.locator('[data-section="2"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'space-section-2');
    assert.equal(await page.evaluate(()=>{
      const section=document.getElementById('space-section-2').getBoundingClientRect();
      const viewport=document.getElementById('app-content').getBoundingClientRect();
      return section.top>=viewport.top && section.top+60<viewport.bottom;
    }),true);
    await page.locator('#space-section-2 .wiki-note [data-chat]').click();
    assert.equal(await page.locator('.chat-heading h4').textContent(),'Questions for the dealer');
    await navigate('car');
    await page.locator('.space-rail [data-card="1"]').click();
    await page.locator('.wiki-linked-material [data-card="2"]').click();
    assert.equal(await page.locator('.wiki-detail>h4').textContent(),'Questions for a test drive');
    await page.locator('.wiki-source-link').click();
    assert.equal(await page.locator('.sources-grid').isVisible(),true);
    await navigate('car');
    await page.locator('.wiki-rail-source').first().click();
    assert.equal(await page.locator('.source-note').isVisible(),true);
    results.push('Wiki contents navigation, section focus, note discussions, connected pages, and direct source links passed.');
    await navigate('car');
    await page.locator('#project-settings').click();
    await page.locator('[data-toggle-folder]').click();
    assert.match(await page.locator('.settings-folder').textContent(), /example folder is attached/);
    assert.equal(await page.locator('[data-project="car"] .file-access-mark').count(), 1);
    await page.locator('[data-memory="default"]').click();
    await navigate('trip');
    await navigate('car');
    assert.match(await page.locator('.context-pill').textContent(), /Default memory/);
    await page.locator('#project-settings').click();
    await page.locator('[data-toggle-folder]').click();
    assert.equal(await page.locator('[data-project="car"] .file-access-mark').count(), 0);
    await page.locator('[data-memory="project"]').click();
    await page.locator('[data-folder-settings="Personal"]').click();
    await page.locator('[data-folder-label="Home & life"]').click();
    await navigate('car');
    assert.match(await page.locator('#app-breadcrumb').textContent(), /Home & life/);
    await page.locator('[data-folder="Work"]').click();
    assert.equal(await page.locator('#folder-Work').isVisible(), false);
    await page.locator('[data-folder="Work"]').click();
    assert.equal(await page.locator('#folder-Work').isVisible(), true);
    results.push('Folder naming/collapse, project memory selection, optional folder attachment/removal, and state retained between projects passed.');
    await page.locator('[data-route="dot"]').click();
    assert.equal(await page.locator('.dot-recent [data-project]').count(), 4);
    assert.equal(await page.locator('.dot-answer .wiki-preview').count(), 1);
    assert.match(await page.locator('.dot-context').textContent(), /Project-only memory/);
    await page.locator('[data-dot-context="budget"]').click();
    assert.match(await page.locator('.dot-answer').textContent(), /\$850/);
    await page.locator('.dot-answer [data-concept-example]').click();
    assert.equal(await page.locator('#screen-title').textContent(), 'Home Budget');
    assert.equal(await page.locator('.wiki-detail>h4').textContent(), 'The month at a glance');
    await page.locator('[data-route="new"]').first().click();
    assert.equal(await page.locator('.large-composer').isVisible(), true);
    await page.locator('.new-type [data-route="new-project"]').click();
    assert.equal(await page.locator('.new-project-preview').isVisible(), true);
    await page.locator('.new-screen [data-project="website"]').click();
    assert.equal(await page.locator('#screen-title').textContent(), 'New Website');
    await page.locator('[data-route="dinner"]').click();
    assert.match(await page.locator('.standalone-chat').textContent(), /No project needed/);
    await page.locator('[data-route="quick"]').click();
    assert.match(await page.locator('.standalone-chat').textContent(), /sky blue/);
    results.push('Dot navigation, immediate New chat, project option, and both one-off chats passed.');
    for(let i=0;i<4;i++) await page.locator('#next-tip').click();
    assert.match(await page.locator('#tip-copy').textContent(),/ongoing work, conversations, knowledge, and tools/);
    await page.locator('#next-tip').click();
    assert.equal(await page.locator('#screen-title').textContent(), 'Car Search');
    await page.locator('#hide-tip').click();
    assert.equal(await page.locator('#tour-bubble').isVisible(), false);
    await page.locator('#tips-toggle').click();
    assert.equal(await page.locator('#tour-bubble').isVisible(), true);
    await page.locator('#expand-explorer').click();
    assert.equal(await page.locator('#explorer-expanded').evaluate(el=>el.open), true);
    await navigate('studio');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#explorer-expanded').evaluate(el=>el.open), false);
    assert.equal(await page.locator('#screen-title').textContent(), 'Brand Studio');
    await page.waitForFunction(()=>document.activeElement?.id==='expand-explorer');
    assert.equal(await page.locator('#expand-explorer').evaluate(el=>el===document.activeElement), true);
    await page.locator('.wiki-open-page[data-card="0"]').click();
    await shot('desktop-inline-conversation');
    results.push('All tutorial stops, dismissal/reopening, expanded view, Escape, state retention and focus return passed.');
    for (const width of [1280,768,390,320]) {
      await page.setViewportSize({width,height:900});
      await page.reload();
      for(const project of projects) {
        await navigate(project.id);
        await noOverflow(`${width}: ${project.name}`);
        for(let i=0;i<3;i++) {
          await page.locator(`.wiki-open-page[data-card="${i}"]`).click();
          await noOverflow(`${width}: ${project.name} page ${i+1}`);
          await page.locator('.artifact-location [data-view="overview"]').click();
        }
      }
      await navigate('car');
      await page.locator('#project-settings').click();
      await noOverflow(`${width}: settings`);
      if(width===390) {
        await navigate('website');
        await shot('mobile-website');
        await page.locator('#mobile-projects').click();
        assert.equal(await page.locator('.app-sidebar').isVisible(),true);
        await shot('mobile-navigation');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.app-sidebar').isVisible(),false);
      }
    }
    results.push('1280, 768, 390 and 320px: all project overviews and all 36 pages have no page/app horizontal overflow; mobile navigation and Escape passed.');
    await page.setViewportSize({width:1600,height:1100});
    await page.reload();
    await navigate('car');
    await shot('desktop-overview');
    await page.locator('#project-navigation').evaluate(el=>{el.scrollTop=el.scrollHeight;});
    assert.equal(await page.locator('.dot-nav').isVisible(),true);
    const sidebarTop = await page.locator('.app-sidebar').boundingBox();
    const dot = await page.locator('.dot-nav').boundingBox();
    assert.ok(dot.y >= sidebarTop.y && dot.y < sidebarTop.y+100);
    await page.locator('[data-share]').first().click();
    const shareTargets = [
      ['Reddit', 'www.reddit.com', '/submit', 'url'],
      ['Facebook', 'www.facebook.com', '/sharer/sharer.php', 'u'],
      ['X', 'x.com', '/intent/tweet', 'url'],
      ['LinkedIn', 'www.linkedin.com', '/sharing/share-offsite/', 'url'],
      ['Bluesky', 'bsky.app', '/intent/compose', 'text'],
      ['WhatsApp', 'wa.me', '/', 'text'],
    ];
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    assert.equal(await page.locator('.share-destination').count(), shareTargets.length);
    for (const [name, host, pathname, parameter] of shareTargets) {
      const link = page.getByRole('link', {name:`Share on ${name} (opens in a new tab)`,exact:true});
      const destination = new URL(await link.getAttribute('href'));
      assert.equal(destination.hostname, host);
      assert.equal(destination.pathname, pathname);
      const payload = destination.searchParams.get(parameter);
      if (parameter === 'text') assert.ok(payload.includes(canonical));
      else assert.equal(payload, canonical);
      assert.equal(await link.getAttribute('rel'), 'noopener noreferrer');
      // Inspect the actual new-tab navigation without posting or signing in.
      await context.route(destination.href, route => route.fulfill({status:200,body:'Share destination test'}));
      const popupReady = context.waitForEvent('page');
      await link.click();
      const popup = await popupReady;
      await popup.waitForLoadState();
      assert.equal(popup.url(), destination.href);
      await popup.close();
      await context.unroute(destination.href);
    }
    await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(url).origin});
    await page.locator('#copy-link').click();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),canonical);
    assert.equal(await page.locator('#copy-link').textContent(),'Copied');
    const email = new URL(await page.locator('.share-options a').getAttribute('href'));
    assert.equal(email.protocol,'mailto:');
    assert.ok(email.searchParams.get('body').includes(canonical));
    await page.locator('#close-share').focus();
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href').startsWith('mailto:')),true);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'close-share');
    for (const width of [1440,390,320]) {
      await page.setViewportSize({width,height:700});
      assert.equal(await page.locator('#share-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth),true);
      for (const link of await page.locator('.share-destination').all()) assert.equal(await link.isVisible(),true);
      if (output) await page.locator('#share-dialog').screenshot({path:path.join(output,`share-${width}.png`)});
    }
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#share-dialog').isVisible(),false);
    assert.equal(await page.locator('[data-share]').first().evaluate(el=>el===document.activeElement),true);
    await page.locator('[data-share]').last().click();
    assert.equal(await page.locator('#share-dialog').isVisible(),true);
    assert.equal(await page.locator('#copy-link').textContent(),'Copy link');
    await page.locator('#close-share').click();
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    assert.deepEqual(errors,[]);
    results.push('Dot/New remain above the scrolling project list; six social share destinations open correctly, copy and email payloads, keyboard focus, both share buttons, mobile dialog and reduced motion passed; no browser or CSP errors.');
    const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const staticPage=await noJS.newPage();
    await staticPage.goto(url);
    assert.equal(await staticPage.locator('.no-script').isVisible(),true);
    assert.equal(await staticPage.locator('#letter-heading').isVisible(),true);
    assert.equal(await staticPage.locator('#explorer').isVisible(),false);
    assert.equal(await staticPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    await noJS.close();
    results.push('Without JavaScript, the letter and a meaningful concept summary remain readable.');
    console.log(results.join('\n'));
    if(output) fs.writeFileSync(path.join(output,'results.json'),JSON.stringify(results,null,2));
    await context.close();
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
