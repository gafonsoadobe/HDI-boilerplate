# Dynamic features plan — hdiseguros.com.br (home page)

| phase | deliverables | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|
| recreate (replica Phase 3) | hero carousel, header mega menu + search box + mobile drawer, quick-access chooser modal, fraud-alert popup, Sofia chat panel open/close | carousel slides as block rows; modals as authored fragments/section content; chat is a widget (no authored rows) | motion-observe / motion-compare parity; static gate per breakpoint | — | in the archetype |
| deploy | the same in EDS blocks; search form posts to `https://www.hdiseguros.com.br/busca`; EN switcher and portal links verbatim | — | published-origin gate 1440/360 | search, locale scope | small |
| martech (before deploy) | `scripts/martech.js` from `martech-scaffold.mjs`, every part disabled | contract only | `dynamics-check.mjs` martech feature: `/` requests no CMP/GTM host | enable CMP + GTM (martech-handoff.md) | small |
| chat backend | none now (interim: no backend connected) | — | — | endpoint + reCAPTCHA key | owner |
