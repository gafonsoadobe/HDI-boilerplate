# Dynamics parity check — https://main--e2ce2855--aemcoder.aem.page — 2026-12-17T22:54:47.990Z

Replayed 8 checks over 8 features · pass 8 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| 'Como quer acionar o seu seguro?' chooser dialog | M | done | click-dialog | PASS | dialog 1440px · heading "Como quer acionar o seu seguro?" · 0 fields · Escape closes: true |  |
| hero banner carousel (8 slides, 20 s autoplay, dots) + header menu overlay | R | done | dom-count | PASS | 8 × .hero .hero-slide (min 8) |  |
| hero banner carousel (8 slides, 20 s autoplay, dots) + header menu overlay | R | done | dom-count | PASS | 8 × .hero .hero-dots button (min 8) |  |
| hero banner carousel (8 slides, 20 s autoplay, dots) + header menu overlay | R | done | dom-count | PASS | 5 × #site-nav #containerbox .menu-col (min 5) |  |
| menu search box → source /busca | S | interim | dom-count | PASS | 1 × #searchbox form[action*='/busca'] input[name='q'] (min 1) |  |
| Sofia virtual-assistant chat | F | interim | click-dialog | PASS | dialog 1440px · heading "" · 1 fields · Escape closes: true |  |
| page boots without uncaught exceptions | - | done | no-page-errors | PASS | none on 1 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- 'Alerta de fraude' popup (M) — skipped-source-broken
- AdOpt CMP + GTM-NKJZBW2 (and the tags it fires), Hand Talk (T) — scaffolded-awaiting-owner · owner: enable consent.cmp and the GTM route in stardust/martech-contract.json (martech-handoff.md)
