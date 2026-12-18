# EDS conversion log — hdiseguros.com.br (replica, single page)

## Decisions

- **Publish: yes** (run decision, recorded once). Every delivered page, the redirects sheet and the chrome
  documents (`/nav`, `/footer`) go live on `main--e2ce2855--aemcoder.aem.live` (`deploy-batch.mjs` without
  `--no-publish`, or `POST admin.hlx.page/live/…`).
- Site root: the source root serves the home page, delivered as the `/index` document (`/` ≡ `/index`).
- Chrome is overlay chrome (fixed accessibility bar + fixed logo/menu tile): `--nav-height: 0`.
- Martech: `scripts/martech.js` scaffolded from `stardust/martech-contract.json`, every part disabled
  (AdOpt CMP + GTM-NKJZBW2); enabling is the owner's (`stardust/martech-handoff.md`).

## Blocks (decode tier)

| block | tier | content model |
|---|---|---|
| header | template-slotted (chrome) | `/nav`: brand + labels · accessibility bar · overlay social + search · menu columns |
| footer | template-slotted (chrome) | `/footer`: brand · legal links · WhatsApp card · cookie notice |
| hero | reconstructive (repeat) | row per slide: desktop image, mobile image, link (title) |
| quick-access | reconstructive (repeat) | head row (h1, h3) + row per tile: icon, link or label, GTM class |
| products | reconstructive (repeat) | row per product: icon, h4 link, text link, "Saiba mais" |
| resources | reconstructive (repeat) | row per banner: image, hit-area links |
| toolbox | template-slotted | one row: Sofia card, Portal do Segurado, Acesso rápido |
| services | reconstructive (repeat) | row per tile: image, link, GTM class |
| see-too | reconstructive (repeat) | row per card: image, h5 link, text, "Saiba mais" |
| quick-access-modal | template-slotted | title row + row per column: icon, body |
| sofia-chat | widget-like dialog | greeting, interim status |
| (default content) | section styles | `home-container`, `alerta-fraudes`, `highlights` |

## Fonts

⚠️ HDI Sans / HDI Sans Condensed are proprietary (HDI Group) — self-hosted from the source for fidelity;
licence to be confirmed before go-live (`fonts/LICENSING.md`, register R-01). Font Awesome 5 Brands is OFL.

## Notes

- Favicon: the crawler captured none (no `link[rel~=icon]`; `/favicon.ico` not reachable from the crawl) —
  the boilerplate icon ships until the owner provides one.
- GTM click triggers key on `.botao-*`, `.home-quick-access-item`, `.home-highlight-service--img`,
  `.home-highlight-service-title`: those classes are kept (config cells on quick-access and services).
- Lint: `npm run lint` clean (eslint, stylelint, design-tokens check, breakpoint-lint mobile-first).
