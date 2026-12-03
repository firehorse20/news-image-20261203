# The World Today — 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/firehorse20/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/firehorse20/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

A one-page newspaper front page summing up the world news of Thursday,
3 December 2026 — 36 stories across 12 regions, with a UTC time bar and a
schematic world map.

## Leads

- **Kyiv:** a Russian strike hits a shopping mall in Obolon; 4 killed,
  29 hurt, on the third straight day of attacks. The lead carries a small
  drawn mall-and-blast scene with a claim annotation (4 killed · 29 hurt —
  Wed toll 21+ dead; German embassy, opera house hit).
- **Washington:** Nvidia chief Jensen Huang admits under oath that chips
  were smuggled to China; Trump defends him mid-hearing.
- **Hormuz:** an oil tanker explodes on a sea mine leaving the Strait of
  Hormuz; Brent climbs to $96.
- **NATO:** allies split on shooting down Russian missiles over Ukraine;
  Poland urges action, the Kremlin warns of escalation.
- **Gaza:** a US-led force of 500 troops could deploy within 60 days,
  staging from a Rafah base.

Every story is dated 3 December 2026; the two carry-overs (the Wednesday
Kyiv toll, the Epstein bill's Senate passage) are marked [update].

## How it is built

`page.html` is the front page, rendered at build time only in headless
Chromium to `entry.png` (1024×1024 PNG). `main.ts` (Node 22,
standard library only) does **not** launch a browser at grade time: it only
copies the committed `entry.png` into `$MAKEFUN_OUTPUT_DIR` after verifying
its PNG magic, a 1024×1024 IHDR, an IDAT chunk, a trailing IEND chunk and
the 1 MiB cap — then re-reads the copy and compares hashes. Two renders are
byte-identical; two `main.ts` runs are byte-identical; 0 console/page errors,
0 non-local requests.

## Files

- `page.html` — the front page source
- `entry.png` — the rendered front page (1024×1024)
- `main.ts` — the grade-time program (copy-only, no browser, no network)
- `LICENSE` — MIT (kit starter, byte-identical)
- `.makefun/owner.json` — the owner's wallet for payouts
