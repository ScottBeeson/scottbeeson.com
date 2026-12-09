# Scott Beeson’s public website

Read [shared development guidance](../IncubatorRedux/shared/guidance.md). This repository is the public GitHub Pages site, separate from the private scottbeeson-platform portal. Do not copy private portal material or configuration here.

GitHub Pages publishes the root of `prod` at `https://www.scottbeeson.com`; the apex redirects to www. Preserve `CNAME` and unrelated pages. Fetch and check the remote before publishing; commit reviewed changes, push `prod`, then verify the Pages build and public response.

## Open letter to OpenAI

`openlettertoopenai.html` and `assets/openletter/` contain the independent public letter and its interactive concept. The message emphasizes continuity across Projects, Spaces, hubs, and assistants. Technical bug reports are optional supporting references, not the main argument.

The concept uses fictional car names and scripted browser-only state. No accounts, live AI, external calls, analytics, personal data, or persistence. Reload or “Start again” resets it. Keep the concept label visible. The page is usable without JavaScript; the letter, initial illustration, and links remain available.

Check JavaScript with `node --check assets/openletter/letter.js`. Preview with `python -m http.server 8796 --bind 127.0.0.1` from this directory. Verify desktop and narrow layouts, all concept steps and follow-up, keyboard tabs, sharing success/fallback, Escape/focus return, reduced motion, and no-JavaScript reading. `assets/openletter/social.png` is the 1200×630 social preview.

Implemented December 9, 2026. Local Chrome checks passed at 1440, 1024, 768, 390, and 320 pixels: all concept steps, both follow-up controls, reset, no horizontal overflow, keyboard tabs, real clipboard copy and failure fallback, modal focus containment/Escape/focus return, reduced motion, and no-JavaScript reading. No console errors. Desktop and mobile captures were visually reviewed. Physical-device, Safari, and screen-reader testing were not performed. Scott has approved scope and publication, but has not yet reviewed the finished design.

The social card's editable source is `assets/openletter/social.svg`; render it in a browser at 1200×630 to regenerate `social.png`.
