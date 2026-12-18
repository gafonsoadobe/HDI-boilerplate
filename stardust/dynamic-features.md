# Dynamic features — hdiseguros.com.br (replica, home page only)

<!-- curated from stardust/dynamics/dynamic-features.generated-plan.md (22 rows) + the captured DOM (stardust/current/pages/index.html). Depth probe ran in the shared 'chrome' browser mode: the detector's own 'plain' headless mode is answered 403 by the origin's Akamai edge (journal § preserve-direction). -->

## Listings contract

none — the home page has no listing blocks (the "Veja também" band is two authored cards).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | m-quickaccess-modal | "Como quer acionar o seu seguro?" chooser modal (`.quickAccess .modal`) opened from a quick-access item | M | 1/1 | rebuild-native | runtime | self | planned | modal-loader | — | captured DOM `.quickAccess .modal` |
| 2 | m-fraud-alert-popup | "Alerta de fraude" popup (`.popup .modal`) | M | 1/1 | rebuild-native | runtime | self | planned | modal-loader | — | captured DOM `.popup .modal` |
| 3 | r-hero-carousel | hero banner carousel (slick, dotted, autoplay) + header chrome (mega menu with search box, mobile drawer) | R | 1/1 | rebuild-native | block / runtime | self | planned | carousel · chrome-interaction | — | `.carousel.home-banner.slick-initialized` |
| 4 | s-site-search-form-busca | site search box in the menu → `/busca?q=` | S | 1/1 | embed-passthrough | widget | self | planned | link-out | interim: the form submits to the source's `/busca` (only the home page is migrated; the corpus stays on the source) — owner decides index-backed search when the rest of the site moves | `#searchbox form[action=/busca]` |
| 5 | f-form-mensagem | "Sofia" virtual-assistant chat (`form#mensagem`, 1 textarea) behind "Iniciar chat" | F | 1/1 | rebuild-native | widget | needs-backend | planned | forms · chat | chat backend endpoint (owner); interim: panel opens/closes as on the source, sending shows no backend connected | `form#mensagem` + captcha/antibot signal |
| 6 | f-form-protection-captcha-antibot | reCAPTCHA (www.google.com/recaptcha) on the chat | F | 1/1 | embed-passthrough | embed | needs-backend | pending | forms | site key belongs to the owner, rides with #5 | www.google.com, www.gstatic.com |
| 7 | t-cmp-adopt | AdOpt consent manager (tag.goadopt.io, disclaimer-api/axeptio-api.goadopt.io) | T | 1/1 | embed-passthrough | embed | needs-business-decision | planned | consent-gated-tags | owner enables `consent.cmp` (martech-handoff.md) | `script.adopt-injector` |
| 8 | t-tag-manager-google-tag-manager | Google Tag Manager GTM-NKJZBW2 (GA4, UA, Ads, Hotjar, Mouseflow, Facebook, LinkedIn, TikTok, AdSense, Metricool inside) | T | 1/1 | embed-passthrough | embed | needs-business-decision | planned | consent-gated-tags | owner enables the route (martech-handoff.md) | martech/tags.json |
| 9 | t-tags-loaded-by-gtm | rows 13–20 of the draft (metricool, session replay, GA/Ads, retargeting pixels, facebook, linkedin, adtrafficquality) — fired by GTM, not routed separately | T | 1/1 | embed-passthrough | embed | needs-business-decision | planned | consent-gated-tags | rides with #8 | draft rows 13–20, 2–3 |
| 10 | a-handtalk-plugin | Hand Talk sign-language accessibility plugin (plugin.handtalk.me remote-config) | A | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | owner: keep the Hand Talk token on the new host (carried in martech hand-off "also seen") | plugin.handtalk.me XHR |
| 11 | a-cms-app-settings-object-datalayer | `dataLayer` global | A | 1/1 | static-snapshot | content | self | planned | read-settings | keep the global name (GTM reads it) | globalState |
| 12 | v-maps-embedded-map-service | Google Maps JS loaded on the page (no visible map on the home page) | V | 1/1 | static-snapshot | content | self | planned | media-as-url | none — no map renders on the home page; reason recorded, unfreeze when a page with a map migrates | maps.googleapis.com |
| 13 | i18n-locale-variants | EN switcher (`/us/en`) | I18N | 1/1 | static-snapshot | content | needs-business-decision | planned | locale-tree | locale scope (owner); interim: the switcher links to the source's EN tree | hreflang/switcher |
| 14 | x-sign-in-account-links | Portal do Segurado / corretor sign-in links | X | 1/1 | static-snapshot | content | needs-backend | planned | link-out | links kept verbatim to the source's portals (off-site apps) | auth links |
| 15 | a-goadopt-api | disclaimer-api / axeptio-api.goadopt.io XHR | A | 1/1 | embed-passthrough | embed | needs-business-decision | planned | consent-gated-tags | rides with #7 | draft rows 4–5 |
| 16 | a-other-unknown-xhr | px.ads.linkedin.com, ep1.adtrafficquality.google | A | 1/1 | embed-passthrough | embed | needs-business-decision | planned | consent-gated-tags | rides with #8 (fired by GTM custom HTML) | draft rows 2–3 |

## Decision batch

One message to the owner (hands-off: interim tiers ship now, nothing is decided-out):

- **Tags and consent** (#7, #8, #9, #10, #15, #16): everything is carried in `stardust/martech-contract.json`, switched off; turning the CMP and GTM on is the owner's (`stardust/martech-handoff.md`).
- **Chat backend** (#5, #6): the Sofia assistant's endpoint and reCAPTCHA key.
- **Search and locale scope** (#4, #13): the box and the EN switcher point to the source until the rest of the site migrates.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none | — |
