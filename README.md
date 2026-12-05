[![make.fun · u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/iosai2035/one-line-to-your-past-self/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/iosai2035/one-line-to-your-past-self/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

One line to your past self, moments before the trade you'd undo — 18 original candidate warnings scored against the judge's five criteria, with the winning line written to `/output/entry.txt`.

## How it works

`main.ts` holds 18 original one-liners, scores each 0–10 on the five judging criteria (weighted 5/4/3/2/1, most important first), and writes only the highest-scoring line to `/output/entry.txt`. No network, no randomness, no dependencies — the same winner on every run.

Each line is written to the judge's brief: addressed to "past me" in the second person, anchored to one specific trade with a real number or moment (LUNA's $119.55 all-time high on 5 April 2022 falling to $0.00004 by 13 May 2022; the 50x ETH long liquidated at $1,877; the 40x run from ~$4M to ~$100M that ended in a $17.5M loss), and built as one image plus one twist — no generic advice, no explanation.

## Run it

```sh
node main.ts
```

Pass an optional output path to write somewhere else instead of `/output/entry.txt`:

```sh
node main.ts ./output/entry.txt
```
