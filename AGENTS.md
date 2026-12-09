# Scott Beeson’s public website

Read [shared development guidance](../IncubatorRedux/shared/guidance.md). This repository is the public GitHub Pages site, separate from the private scottbeeson-platform portal. Do not copy private portal material or configuration here.

GitHub Pages publishes the root of `prod` at `https://www.scottbeeson.com`; the apex redirects to www. Preserve `CNAME` and unrelated pages. Fetch and check the remote before publishing; commit reviewed changes, push `prod`, then verify the Pages build and public response.

## Open letter to OpenAI

`openlettertoopenai.html` and `assets/openletter/` contain the independent public letter and its explorable app concept. Scott’s latest direction emphasizes visual work, flexible organization, and a single entry point across Projects, Spaces, hubs, and assistants. The Dot is one part of this unified experience, not the central project manager. Background/supporting references were removed completely at his request.

`explorer.js` contains twelve fictional projects: car search, party planning, family travel, fitness, budgeting, learning, scheduling software, system migration, quarterly reporting, a website, branding, and a podcast. Each has a visual dashboard, three navigable pages with adjacent conversations, related chats, source previews, and project context/settings. The sidebar has Dot and New above customizable folders that contain projects and one-off chats. New opens a chat first and offers a Project option. Tutorial callouts are dismissible; the workspace can expand into a modal. The mobile project menu retains the same hierarchy.

This is navigation-only, with scripted browser state. Sample folder attachment, memory choices, and folder labels change only the current in-memory preview. Reload resets everything. No accounts, live AI, external calls, analytics, personal data, real file access, or persistence. Keep the fictional-concept label visible. Without JavaScript, the letter and a static concept summary remain available.

Check JavaScript with `node --check assets/openletter/letter.js` and `node --check assets/openletter/explorer.js`. Preview with `python -m http.server 8796 --bind 127.0.0.1` from this directory. With Playwright available to Node and Chrome installed, run `node tests/openletter-explorer.browser.cjs`. Optional `LETTER_URL` selects another served URL; optional `QA_OUTPUT` names a temp directory for captures and results. `assets/openletter/social.png` is the 1200×630 social preview.

Rebuilt December 9, 2026. Browser verification covers all twelve dashboards, 36 pages, 30 source previews, related conversations, folder naming/collapse, memory/file-access preview state, New and Dot, one-off chats, all tutorial stops, expanded view, focus return, mobile navigation, sharing dialog, reduced motion, and no-JavaScript reading. Desktop and narrow layouts down to 320 pixels were checked for overflow and representative captures visually reviewed. Physical-device, Safari, and screen-reader testing were not performed. Scott has requested the rebuild; acceptance of this revision remains open.

The social card's editable source is `assets/openletter/social.svg`; render it in a browser at 1200×630 to regenerate `social.png`.
