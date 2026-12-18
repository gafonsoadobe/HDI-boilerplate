# Font licensing — confirm before going live

| file | family | foundry / owner | status |
|---|---|---|---|
| hdisans-regular-web.woff | HDI Sans (HDI-Regular) | HDI Group corporate typeface (proprietary) | self-hosted from the source site; licence for this host to be confirmed by HDI |
| hdisans-bold-web.woff | HDI Sans Bold (HDI-Bold) | HDI Group (proprietary) | as above |
| hdisans-italic-web.woff | HDI Sans Italic (HDI-Italic) | HDI Group (proprietary) | as above |
| hdisanscond-regular-web.woff | HDI Sans Condensed (HDICond-Regular) | HDI Group (proprietary) | as above |
| hdisanscond-bold-web.woff | HDI Sans Condensed Bold (HDICond-Bold) | HDI Group (proprietary) | as above |
| fa-brands-400.woff2 | Font Awesome 5 Brands | Fonticons (SIL OFL 1.1 font licence) | redistributable |

Register entry R-01 (stardust/replica/inconsistency-register.md) tracks this alert.

**Remove path:** if the licence cannot be confirmed, delete the five `hdisans*` files and their
`@font-face` rules in `styles/fonts.css`; every stack falls back to Arial.
