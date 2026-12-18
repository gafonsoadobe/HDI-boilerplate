# Inconsistency register — hdiseguros.com.br replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — Proprietary HDI brand faces self-hosted (licensing alert)

- **Evidence:** the source serves HDI-Regular, HDI-Bold, HDI-Italic, HDICond-Regular and HDICond-Bold from
  `/assets/portal/fonts/hdisans*-web.woff` (stardust/replica/source/assets/portal/css/partials/fonts.css);
  the prototype self-hosts the same five files (stardust/prototypes/assets/fonts/) — gate fonts line "every
  declared face loaded", pixel 0.38 % @1440 / 1.00 % @360.
- **Finding:** the faces are a proprietary brand family; their web licence must cover the new host.
- **Minimal change:** none to the design — the files ship as-is; deploy raises its licensing alert and the
  owner confirms the licence (or supplies licensed files) before go-live.
- **Status:** deferred
- **Where:** all page types (landing)
