# Scott Beeson’s public website

Read [shared development guidance](../IncubatorRedux/shared/guidance.md). This repository is the public GitHub Pages site, separate from the private scottbeeson-platform portal. Do not copy private portal material or configuration here.

GitHub Pages publishes the root of `prod` at `https://www.scottbeeson.com`; the apex redirects to www. Preserve `CNAME` and unrelated pages. Fetch and check the remote before publishing; commit reviewed changes, push `prod`, then verify the Pages build and public response.

## Open letter to OpenAI

`openlettertoopenai.html` and `assets/openletter/` contain the independent public letter and its explorable app concept. Scott’s latest direction emphasizes visual work, flexible organization, and a single entry point across Projects, Spaces, hubs, and assistants. The Dot is one part of this unified experience, not the central project manager. Background/supporting references were removed completely at his request.

`explorer.js` contains twelve fictional projects: car search, party planning, family travel, fitness, budgeting, learning, scheduling software, system migration, quarterly reporting, a website, branding, and a podcast. `project-spaces.js` supplies their structured notebook content; load it before `explorer.js`. `spaces.css` styles the wiki-like overviews and pages. Each project has an overview with a contents index, embedded visuals, tables, contextual notes, linked pages, and related sources and conversations. All 36 pages have substantive content and adjacent discussion. The sidebar has Dot and New above customizable folders containing projects and one-off chats. New opens a chat first; Project brings ongoing work, conversations, knowledge, and tools together with shared context. Tutorial callouts are dismissible; the workspace can expand into a modal. The mobile project menu retains the same hierarchy.

This is navigation-only, with scripted browser state. Sample folder attachment, memory choices, and folder labels change only the current in-memory preview. Reload resets everything. No accounts, live AI, external calls, analytics, personal data, real file access, or persistence. Keep the fictional-concept label visible. Without JavaScript, the letter and a static concept summary remain available.

Check JavaScript with `node --check` on `assets/openletter/letter.js`, `assets/openletter/explorer.js`, and `assets/openletter/project-spaces.js`. Preview with `python -m http.server 8796 --bind 127.0.0.1` from this directory. With Playwright available to Node and Chrome installed, run `node tests/openletter-explorer.browser.cjs`. Optional `LETTER_URL` selects another served URL; optional `QA_OUTPUT` names a temp directory for captures and results. `assets/openletter/social.png` is the 1200×630 social preview.

Revised December 9, 2026. Browser verification covers all twelve notebooks, 36 pages, 30 source previews, contents navigation and focus, note discussions, linked pages and sources, folder naming/collapse, memory/file-access preview state, New and Dot, one-off chats, all tutorial stops, expanded view, focus return, mobile navigation, sharing dialog, reduced motion, and no-JavaScript reading. Desktop and narrow layouts down to 320 pixels were checked for overflow and representative captures visually reviewed. Physical-device, Safari, and screen-reader testing were not performed. Scott approved the overall redesign and requested richer wiki-like examples; this refinement remains open for his review.

The social card's editable source is `assets/openletter/social.svg`; render it in a browser at 1200×630 to regenerate `social.png`.
