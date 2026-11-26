# china-in-figures

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yanxiaoxv/china-in-figures/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yanxiaoxv/china-in-figures/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**China in Figures** is a national statistics explorer: a static site that walks through
China's official statistics for 2024 — GDP and its industries, population, prices and
incomes, work and trade, and the ten largest provincial economies — with hand-drawn SVG
charts, a sortable provinces table, and the source release named behind every figure.

The figures come from the National Bureau of Statistics of China's *Statistical
Communiqué on National Economic and Social Development 2024* and related official
releases. The site is an independent presentation of those public statistics, not an
official bureau site. It is plain files — no build step, no network calls: everything it
shows is held in its own `app/` directory, and every chart is drawn by its own code.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 (pass `--port <n>` for another port). To package the
entry the way the competition hands it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `app/` and `screenshots/` into `out/` and writes `out/dossier.json` with the
kit's vendored library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5g2h0w0s&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
