# Replica notes — instruments the origin's edge refuses

The origin (Akamai, `x-akamai-transformed`) answers the bundled Chromium in plain headless mode with HTTP 403
while the shared `chrome` mode (real Chrome headless) gets 200. No stealth tier, UA or header change is used.

- `cap-probe.mjs` (capture and `--against`): blocked (403). The sizing model in `stardust/replica/sizing.json`
  is measured with the chrome-mode browser at 1440, 360 and 1920 on both sides (body 1700 cap, 1170 container);
  the content-cap row is recorded from that measurement.
- `chrome-explore.mjs` (header contract): `--plain` → bot challenge; its other tier is the headed stealth
  escalation — not used. Header behaviour observed with `motion-observe.mjs` instead (menu open/close/lock,
  `min` at scroll ≥ 300 px) and implemented; the gate's `header contract: NOT RECORDED` is the accepted residual.
- `dynamics-detect.mjs`: ran from a throwaway copy switching its browser to `chrome` mode (journal).
- `measure.mjs`, `diff-report.mjs`, `sibling-variance.mjs`: plain mode, not used.
- `source-spec.mjs compare` @360: the live spec does not record the hero + quick-access band (the hero is a
  20 s autoplay carousel; source-spec does not hold timers, so each capture lands on a different slide —
  933 / 952 px band bottoms in two captures, 914 px in a direct probe and in the gate's timer-held reference).
  Every other section matches; the gate (timer-held) measured height delta 0 and 1.00 % pixels.
