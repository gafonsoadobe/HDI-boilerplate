# Site guide — www.hdiseguros.com.br → main--e2ce2855--aemcoder.aem.live

> Generated 2026-12-17 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-17. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 1 page in `content/` (1 verified), plus 2 other documents (/footer, /nav).
- **Blocks:** 15 in `blocks/`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `hero` block, and what do I re-check if I change it?"
- "Build a new `landing` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.hdiseguros.com.br, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/` contain on the old site?"

## Open before go-live

- Turn on analytics, tags and consent when ready: set `enabled: true` on `consent.cmp` (AdOpt) and the GTM route in `stardust/martech-contract.json`, re-run `martech-scaffold.mjs` (stardust/martech-handoff.md).
- Confirm the HDI Sans webfont licence for the new host (fonts/LICENSING.md, register R-01) before go-live.
- Decide the Sofia chat backend (endpoint + reCAPTCHA key); until then the chat shows a no-backend notice.
- Decide when search and the other pages move; until then the search box and internal links go to www.hdiseguros.com.br.
- Provide a favicon (none was captured from the source); the boilerplate icon ships meanwhile.
- Optional: add JSON-LD structured data to the home page (P2).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| AdOpt consent manager (tag.goadopt.io, disclaimer-api/axeptio-api.goadopt.io) | planned | owner enables `consent.cmp` (martech-handoff.md) |
| Google Tag Manager GTM-NKJZBW2 (GA4, UA, Ads, Hotjar, Mouseflow, Facebook, LinkedIn, TikT… | planned | owner enables the route (martech-handoff.md) |
| Hand Talk sign-language accessibility plugin (plugin.handtalk.me remote-config) | pending | owner: keep the Hand Talk token on the new host (carried in martech hand-off "also seen") |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary HDI brand faces self-hosted (licensing alert) — deferred (`stardust/replica/inconsistency-register.md`)
- **Accepted:** ICON DIFF "abrir assistência 24h" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "avisar um sinistro" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "emitir 2ª via de boleto" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "portal do segurado" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "portal do corretor" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "portal do terceiro" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "fale com a gente!" — EDS media pipeline renames every authored image to media_<sha>; the file is the one captured from the source and uploaded to DA (stardust/deploy/media-ledger.json) — same icon, new name (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "abrir recursos assistivos." — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "abrir tradutor de língua de sinais." — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING CTA "Saiba mais" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Alerta de fraude." — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "A HDI Seguros comunica que não efetua cobranças" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Existem diversas formas de fraudes" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "(empréstimos, venda de veículos, criptomoedas" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Oferta de produtos ou serviços" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Links/sites/domínios" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Serviços Advocatícios" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Leilões fraudulentos" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Boletos fraudados" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Reforçamos também que a HDI" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (verified: div.popup renders 0x0 in the frozen live snapshot) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "(ao realizar o pagamento" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Recursos Assistivos" — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING BODY "Acessível em Libras" — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "abrir assistência 24h" — measured present on the delivered page (measure.mjs: .quick-access [aria-controls] img 36×36 at x1042 y187, media_1275b82….svg = the captured ico-assist-24h.svg); the trigger has no href on both sides, so the probe no longer pairs the icon by anchor (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "alerta de fraude" — source fraud-alert popup (.popup .modal): its opener script is commented out on the source, so it never shows (motion-observe: dead); not rebuilt — the always-visible red fraud bar carries the message (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "facebook twitter instagram" — third-party tag/CMP element injected by the source's tag stack (AdOpt controller badge, Hotjar _hjSafeContext frame, AdSense 'Advertisement' frame); carried over in stardust/martech-contract.json switched off — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ARIA-LABEL "Abrir recursos assistivos." — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ARIA-LABEL "Abrir tradutor de língua de sinais." — Hand Talk accessibility plugin (plugin.handtalk.me), injected by a third-party script; carried over in the martech hand-off switched off (stardust/dynamic-features.md row 10) — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ARIA-LABEL "Advertisement" — third-party tag/CMP element injected by the source's tag stack (AdOpt controller badge, Hotjar _hjSafeContext frame, AdSense 'Advertisement' frame); carried over in stardust/martech-contract.json switched off — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING TITLE "Advertisement" — third-party tag/CMP element injected by the source's tag stack (AdOpt controller badge, Hotjar _hjSafeContext frame, AdSense 'Advertisement' frame); carried over in stardust/martech-contract.json switched off — the owner enables it (`stardust/replica/accepted.json`)
- **Accepted:** MISSING TITLE "_hjSafeContext" — third-party tag/CMP element injected by the source's tag stack (AdOpt controller badge, Hotjar _hjSafeContext frame, AdSense 'Advertisement' frame); carried over in stardust/martech-contract.json switched off — the owner enables it (`stardust/replica/accepted.json`)
- **Decision:** Decision — link targets outside the migrated scope (rollout E2, 2026-12-17) (`stardust/direction.md`)
- **Decision:** Publish: yes (`stardust/eds-conversion-log.md`)
- **Decision:** Site root: the source root serves the home page, delivered as the `/index` docum (`stardust/eds-conversion-log.md`)
- **Decision:** Chrome is overlay chrome (fixed accessibility bar + fixed logo/menu tile): `--na (`stardust/eds-conversion-log.md`)
- **Decision:** Martech: `scripts/martech.js` scaffolded from `stardust/martech-contract.json`,  (`stardust/eds-conversion-log.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| hero | Hero carousel | 1 | — |
| products | Product slider | 1 | — |
| quick-access | "Direto ao ponto" quick access | 1 | — |
| quick-access-modal | "Como quer acionar o seu seguro?" dialog, opened from the quick-access block | 1 | — |
| resources | WhatsApp / app banners | 1 | — |
| see-too | "Veja também" cards | 1 | — |
| services | Service tiles | 1 | — |
| sofia-chat | Sofia virtual assistant dialog, opened by the toolbox "Iniciar Chat" button | 1 | — |
| toolbox | Toolbox band | 1 | — |

In `blocks/` but used by no content document: cards, columns, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| landing | Home page | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
