# Deal Rush — Black Friday & Cyber Monday Deal Finder 2026

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/cunong05/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/cunong05/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**Referral code:** `4w89k05q`

Deal Rush is a static Black Friday + Cyber Monday deal finder with **21 real deals** from Amazon, Walmart, Best Buy, Target and Costco — every price checked on **27 Nov 2026 (WIB)** against retailer announcements and deals roundups published 26–27 Nov 2026.

Each deal card shows the product, store, sale price, usual price, discount, a store link, and the time its price was checked — plus an honest verdict (**Great deal / Good deal / Weak deal**) with the evidence behind it, so shoppers can tell a true low from a routine seasonal cut.

## Features

- Search across all deals, plus filters by category, store and discount (30%+ / 50%+)
- Sort by biggest discount, biggest dollar saving, or price
- A summary bar: deal count, total savings, average discount, deepest cut
- Works on desktop and phone; runs entirely from static files with **no network requests**
- No external images or fonts — product art is inline SVG, styled with local CSS

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server 8080 --directory app`, then open http://localhost:8080.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) (`black-friday-deal-finder-01`).
