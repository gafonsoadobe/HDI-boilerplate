<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-17T22:10:35.571Z · input stardust/current/_dynamics.json (1 pages, 22 findings) · target probe https://main--e2ce2855--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-plugin-handtalk-me | A | unknown third-party host plugin.handtalk.me | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-ep1-adtrafficquality-google | A | unknown third-party host ep1.adtrafficquality.google | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-disclaimer-api-goadopt-io | A | unknown third-party host disclaimer-api.goadopt.io | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-axeptio-api-goadopt-io | A | unknown third-party host axeptio-api.goadopt.io | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 1/1 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 7 | f-form-protection-captcha-antibot | F | form protection: captcha / antibot | 1/1 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 8 | f-form-mensagem-no-action-js-wired-1-fields | F | form "mensagem" → no action (JS-wired) (1 fields) | 1/1 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 9 | i18n-locale-variants-us-en-en | I18N | locale variants us,en,en | 1/1 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://itunes.apple.com/us/app/hdi-segu" |
| 10 | s-site-search-form-busca | S | site search form → /busca | 1/1 (reach 0/1) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 11 | t-unknown-third-party-host-tag-goadopt-io | T | unknown third-party host tag.goadopt.io | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 12 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 13 | t-unknown-third-party-host-tracker-metricool-com | T | unknown third-party host tracker.metricool.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 14 | t-analytics-session-replay | T | analytics: session replay | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 15 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 1/1 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 18 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 1/1 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 19 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | t-unknown-third-party-host-ep2-adtrafficquality-google | T | unknown third-party host ep2.adtrafficquality.google | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 21 | v-maps-embedded-map-service | V | maps: embedded map service | 1/1 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 22 | x-sign-in-account-links | X | sign-in / account links | 1/1 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://www.yelumseguros.com.br/Pages/co" |

## Triage

- **Ships autonomously (reproducibility `self`):** 3 row(s) — read-settings, search-index-backed, media-as-url.
- **One owner decision batch:** 15 row(s) — inspect the XHR, add a vendor row · production backend (vendor form id + field mapping) · production endpoint; interim capture ships now · which tags run on the new host; property ids.
- **Already delivered by the capture pipeline:** 4 row(s) — no work.
- **Host-bound on the target:** 0 of 0 probed API paths — the off-origin data work.

## Phases

- **tags** — 10
- **detect** — 6
- **forms** — 2
- **locale wave** — 1
- **search** — 1
- **media** — 1
- **register** — 1
