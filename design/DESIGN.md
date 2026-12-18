---
name: "HDI Seguros"
colors:
  hdi-green: "#009c49"
  hdi-green-dark: "#009144"
  hdi-green-active: "#017a3a"
  hdi-red: "#e60115"
  hdi-red-more: "#d2232a"
  hdi-text: "#4d4e4c"
  hdi-muted: "#777777"
  hdi-grey-bar: "#515151"
  hdi-footer-link: "#999999"
  hdi-rule: "#e4e4e3"
  text: "#4d4e4c"
  background: "#ffffff"
  primary: "#009c49"
  on-primary: "#ffffff"
  link: "#009c49"
typography:
  body:
    fontFamily: "HDI-Regular, Arial, sans-serif"
    fontSize: "18px"
    lineHeight: 1.4286
  label:
    fontFamily: "HDICond-Bold, Arial, sans-serif"
    fontSize: "1em"
rounded:
  s: "2px"
  m: "4px"
  l: "8px"
  xl: "24px"
  primary: "4px"
spacing:
  "2xs": "5px"
  xs: "8px"
  s: "10px"
  m: "12px"
  l: "15px"
  xl: "20px"
  "2xl": "30px"
  "3xl": "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "8px 30px 5px"
---

<!-- stardust:provenance writtenBy: stardust:replica · mode: bounded-single ·
     synthesizedFrom: stardust/current/pages/index.json, stardust/prototypes/index-proposed.css -->

# HDI Seguros

Descriptive spec of the current hdiseguros.com.br home page, kept as-is for the platform move (replica,
bounded-single). Every value below traces to the captured page or to the lifted CSS of the gated
prototype; nothing here is a redesign decision.

## Overview

Corporate insurer home page: a green-and-white brand with a red accent, a fixed square logo/menu tile over a
full-bleed hero carousel, a solid green "Direto ao ponto" quick-access panel, a red fraud-alert strip, a product
slider, two app/WhatsApp banners, a green "toolbox" band (Portal do Segurado, Sofia chat card, Acesso rápido),
service tiles, "Veja também" cards and a dark grey footer.

## Colors

- Primary green `#009c49` — panels, buttons, links, the "Saiba mais" text links.
- Darker greens `#009144` (quick-access tiles), `#017a3a` (pressed button).
- Red `#e60115` — the fraud-alert strip; `#d2232a` — the "+" tile on cards.
- Text `#4d4e4c`, muted `#777777`, rules `#e4e4e3`.
- Grey `#515151` — accessibility bar and footer; footer links `#999999`.

## Typography

Proprietary HDI faces, self-hosted from the source: HDI-Regular (body, 18px / 1.4286), HDI-Bold (headings),
HDICond-Regular (secondary copy, footer, quick links), HDICond-Bold (buttons, product names, "Veja também").
The fraud strip uses Helvetica Neue / Arial at 16px. Arial is the fallback after each brand face.

## Layout

Page shell capped at 1700px (`body`); content rows use the 1170px container (970 / 750 below 1200 / 992).
Hero + quick access share one row from 992px (carousel `calc(100% - 467px)`, panel 467px). Products show
4 / 3 / 1 per view. Mobile below 768px stacks every band.

## Components

- Button: uppercase HDICond-Bold, padding 8px 30px 5px, green fill (white variant: white fill, green text),
  a 10% black wipe rises on hover.
- Quick-access tile: 130×130, icon 2em, caption 0.68em.
- Product item: 6.875em icon, 1.875em name, grey sentence, red-bullet "Saiba mais".
- Card ("Veja também"): square image, white caption box 80% wide, red 40px "+" tile.
