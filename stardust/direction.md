---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-17T21:35:40Z
  againstInput: https://www.hdiseguros.com.br/
  readArtifacts:
    - stardust/current/pages/index.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.hdiseguros.com.br/,
promoted mechanically (no direct invocation, no creative decisions).

Synthesized (bounded-single): current/pages/index.json + Phase-3 CSS lift → design/ (at the Phase-3 lift; see journal).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry, deferred: R-01 font licensing alert — no design delta; pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-17T21:35:40Z by the run's `--hands-off` flag (state.json handsOff: true); gates auto-resolve only after every quality gate passes.

## Decision — link targets outside the migrated scope (rollout E2, 2026-12-17)

Scope extension, repointed to the source: the run's scope is the home page only (bounded-single), so every
internal target other than `/` (51 distinct www.hdiseguros.com.br URLs: products, services, Grupo HDI, contact,
privacy, site map, fraud information …) links to its source URL on https://www.hdiseguros.com.br, absolute, in
`/index`, `/nav` and `/footer`. 20 links that were root-relative on the source were made absolute so none
404s on the new host. They return to the new host when those pages migrate (re-run localize-links).
