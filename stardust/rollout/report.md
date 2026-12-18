# Rollout report — hdiseguros.com.br → aem-eds (main--e2ce2855--aemcoder)

```
rollout — www.hdiseguros.com.br → aem-eds
Pages       1 total · 1 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   1 (index 1/1 delivered)
Blocks      11 total (header, footer, hero, quick-access, products, resources, toolbox, services, see-too, quick-access-modal, sofia-chat) · 11 converted · 0 pending
Quality     health 90/100 · open P1 0 / P2 1 (no JSON-LD) / P3 0
Pixel table prototypes 1/1 PASS · deployed 1/1 PASS (pixel-only 1/1) — gates/{prototypes,all}-1440/summary.md; 1440 1.3 % · 360 4.8 %
Design      drift: not run (advisory)
To deliver  none
Content     0 pages awaiting content track
```

What's missing: nothing in scope. The run's scope is the home page only; every other internal target links to
the source site (direction.md, E2 decision).

## Dynamic parity

| feature | status | check | preview | live |
|---|---|---|---|---|
| quick-access chooser dialog | done | click-dialog | PASS | pending CDN expiry |
| hero carousel + header overlay | done | dom-count ×3 | PASS | PASS |
| search box → source /busca | interim | dom-count | PASS | PASS |
| Sofia chat UI | interim (no backend) | click-dialog | PASS | pending CDN expiry |
| page errors | done | no-page-errors | PASS | PASS |
| martech (AdOpt + GTM, all off) | scaffolded-awaiting-owner | martech gate | PASS | PASS |
| fraud popup | skipped-source-broken | — | — | — |

Live: the aem.live CDN serves a stale variant of the block JS to module requests (an `Origin`-keyed cache
object, max-age 7200 s); it expires on its own — re-run `dynamics-check` on the live origin afterwards.

## Owner actions

- Turn on analytics, tags and consent when ready: set `enabled: true` on `consent.cmp` (AdOpt) and the GTM route in `stardust/martech-contract.json`, re-run `martech-scaffold.mjs` (stardust/martech-handoff.md).
- Confirm the HDI Sans webfont licence for the new host (fonts/LICENSING.md, register R-01) before go-live.
- Decide the Sofia chat backend (endpoint + reCAPTCHA key); until then the chat shows a no-backend notice.
- Decide when search and the other pages move; until then the search box and internal links go to www.hdiseguros.com.br.
- Provide a favicon (none was captured from the source); the boilerplate icon ships meanwhile.
- Optional: add JSON-LD structured data to the home page (P2).
