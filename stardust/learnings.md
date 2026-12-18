# Learnings — hdiseguros.com.br replica (2026-12-17)

### Detector and probes in 'plain' headless mode are answered 403 by the source's Akamai edge
- failure class: capture-gap (instrument browser tier)
- evidence: `dynamics-detect.mjs` (mode plain) → HTTP 403 on https://www.hdiseguros.com.br/ (0 findings) while crawl.mjs (mode chrome) → 200; same for cap-probe / measure / chrome-explore against the source. Depth probe re-run from a throwaway copy switched to `mode: 'chrome'` → 22 findings.
- proposed change: `skills/dynamics/scripts/dynamics-detect.mjs` and the replica live-side probes — honour `_crawl-log.json#discovery.fetchTechnique` (open the source in the tier the crawl used) instead of hard-coding `plain`.
- status: pending

### aem.live CDN keeps a stale Origin-keyed variant of block JS after a push
- failure class: silent-render (stale code on the published origin)
- evidence: after pushes at 22:49Z+, `curl -H "Origin: https://main--e2ce2855--aemcoder.aem.live" …/blocks/quick-access-modal/quick-access-modal.js` → `Cf-Cache-Status: HIT`, `Last-Modified 22:24:58` (first push); plain requests got the new file; `POST admin.hlx.page/cache/…` and `/code/…/*` did not clear it. Browsers load block modules with an Origin header, so dynamics-check on .aem.live replayed old code (6/8) while .aem.page replayed 8/8.
- proposed change: `skills/replica/reference/source-fidelity-gate.md` § The published-origin gate and `skills/dynamics/SKILL.md` Phase 5 — before a published-origin round, verify the served block JS WITH an `Origin` header matches the pushed commit; prefer the preview origin until it does.
- status: pending

### content-diff ICON DIFF on every EDS-delivered image (media_<sha> rename)
- failure class: false-positive (gate noise)
- evidence: pub1 content-diff 7 × 🔴 ICON DIFF — source `ico-*.svg` vs build `media_<sha>.svg`, same files (stardust/deploy/media-ledger.json); closed with owner entries in stardust/replica/accepted.json.
- proposed change: `skills/diff/scripts/content-diff.mjs` — pair icons through the media ledger (source URL → uploaded name → served media hash) before reporting ICON DIFF.
- status: pending
