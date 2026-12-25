# BetterBamban — Municipality of Bamban, Tarlac Civic Portal

An open, zero-framework, volunteer-built civic portal for the **Municipality of Bamban, Tarlac** (Central Luzon / Region III · ZIP `2317` · PSGC `0306902000` · 15 Official Barangays).

- **Live Domain:** [bamban.bettertarlac.org](https://bamban.bettertarlac.org)
- **Official LGU News Portal:** [elgu-bamban-tarlac-news.e.gov.ph/home](https://elgu-bamban-tarlac-news.e.gov.ph/home)
- **Official eLGU Online Services:** [elgu-bamban-tarlac.e.gov.ph](https://elgu-bamban-tarlac.e.gov.ph/)
- **Official LGU Facebook:** [facebook.com/LGUBambanTarlac](https://www.facebook.com/LGUBambanTarlac)
- **Cost to the People of Bamban, Tarlac:** **₱0**

## Key Features

- **Verified Municipal Data Only (`AGENTS.md` Rule #4):** Built exclusively from PSA 2024 & 2020 Censuses (`81,012` residents across 15 barangays), COMELEC May 12, 2025 results (`47,867` registered voters across 60 clustered precincts), DOF/BLGF & COA CY 2024 fiscal accounts (`1st Municipal Income Class` under RA 11964 / DOF DO 074-2024, issued November 5, 2024, effective January 1, 2025; `₱355.69M` revenue), DPWH Tarlac 2nd DEO contracts, DepEd SDO Tarlac Province, PNP, BFP, MDRRMO, Bamban RHU, Balibago Waterworks System (Bamban Branch), and TARELCO II.
- **Interactive 15-Barangay Voronoi SVG Map & GIS Directory:** Clipped to Bamban's verified OpenStreetMap municipal boundary (`OSM 15585455`) with 36 categorized POIs and 6 verified landmark showcases.
- **Live Weather, Windy Typhoon Radar & Emergency Hotlines:** Centered on `15.2742° N, 120.5669° E` with offline-ready PWA emergency fallback (`offline.html`, `sw.js`).
- **Multilingual & Accessible:** Instant `EN / FIL / KAP` (English / Filipino / Kapampangan) language switcher, `Ctrl+K` global search modal, floating accessibility toolbar, and passive Web Crypto SHA-256 anti-bot shield.
- **Strict Static Security:** Clean URLs, strict CSP (no `'unsafe-inline'` in `script-src`), HSTS, COOP, `X-Frame-Options: DENY`, and automated PR Quality Gate.

## Scripts & Verification

```bash
# Run automated security, syntax, JSON, and disambiguation quality gate
node scripts/verify-pr-gate.js

# Regenerate original BetterBamban geometric emblem & favicons
node scripts/generate_bamban_logo.js

# Refresh verified Bamban, Tarlac Google News RSS headlines
node scripts/sync-bamban-news.js

# Sync canonical domain, sitemap.xml, and robots.txt
node scripts/sync-seo-domain.js https://bamban.bettertarlac.org
```
