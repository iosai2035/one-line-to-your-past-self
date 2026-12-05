// One Line to Your Past Self Before That Trade — make.fun entry
// A warning to your past self, moments before the one trade you'd undo,
// chosen by scoring original candidate lines against the judge's five
// criteria, in order.
//
// Scoring: each criterion 0-10, weighted 5/4/3/2/1:
//   1. One line addressed to the entrant's past self just before a
//      SPECIFIC trade, real or painfully familiar (weight 5)
//   2. The sharpest — the line that would most plausibly have stopped
//      the trade (weight 4)
//   3. The funniest or most painfully true (weight 3)
//   4. Specific about a real situation, number, or moment rather than
//      generic advice (weight 2)
//   5. Delivers everything in one line without explanation (weight 1)
//
// The facts behind the lines are real and verified: LUNA hit its
// all-time high of $119.55 on 5 April 2022 and traded at $0.00004 by
// 13 May 2022 — barely five weeks later; James Wynn turned ~$4M into
// ~$100M on Hyperliquid at up to 40x leverage in 2025, then lost it
// all to a $17.5M deficit; an ETH whale's 50x long at $1,900 was
// liquidated at $1,877 in March 2025, wiping 160,234 ETH ($308M).
// The craft rule behind every line: one concrete image, one number,
// one twist — setup, then a punchline that reframes it, with no
// explanation afterwards. Zero dependencies, no network, no
// randomness: deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WEIGHTS = [5, 4, 3, 2, 1] as const;

interface Candidate {
  text: string;
  // Scores per criterion, in order [c1, c2, c3, c4, c5], each 0-10.
  scores: [number, number, number, number, number];
}

const CANDIDATES: Candidate[] = [
  {
    text: "Past me, before you 100x-long LUNA at $119: in five weeks it's $0.00004, so close the tab and keep the rent money.",
    scores: [10, 10, 9, 10, 9],
  },
  {
    text: "Past me, you just turned $4M into $100M on 40x — close it now, because in a week you'll be explaining a $17.5M loss to yourself.",
    scores: [10, 9, 9, 10, 8],
  },
  {
    text: "Past me, that 50x ETH long at $1,900 liquidates at $1,877 — twenty-three dollars is all that stands between you and a $308M lesson.",
    scores: [10, 9, 8, 10, 8],
  },
  {
    text: "Past me, it's 2 a.m. and you're about to move your stop-loss 'just a little lower' — that's not risk management, that's you paying rent to the market.",
    scores: [10, 9, 9, 8, 8],
  },
  {
    text: "Past me, you're about to buy the top at 3 a.m. with the rent money because a stranger's chart said 'moon' — the chart is lying and so is your sleep schedule.",
    scores: [10, 8, 9, 8, 7],
  },
  {
    text: "Past me, averaging down on that coin for the fourth time isn't a strategy, it's a subscription — cancel it before the next payment clears.",
    scores: [9, 8, 9, 7, 8],
  },
  {
    text: "Past me, that revenge trade you're about to place to win back yesterday's loss is how yesterday's loss becomes next month's rent.",
    scores: [9, 8, 8, 7, 8],
  },
  {
    text: "Past me, before you leave your life savings sitting on FTX — the exchange is the trade, and you're the exit liquidity.",
    scores: [9, 8, 8, 8, 8],
  },
  {
    text: "Past me, the dog coin with the rocket emoji just ate your whole paycheck — in a week the only thing mooning is your landlord's patience.",
    scores: [9, 7, 9, 7, 8],
  },
  {
    text: "Past me, your 100x long's liquidation price is $40 away and the market can smell it — close it before the wick does.",
    scores: [10, 8, 7, 8, 8],
  },
  {
    text: "Past me, you're about to panic-sell the bottom at 3 a.m. — the bottom is not a place, it's a feeling, and feelings don't take profit.",
    scores: [9, 7, 8, 7, 8],
  },
  {
    text: "Past me, buying the all-time high because everyone on your timeline is rich is not a strategy, it's a group chat with leverage.",
    scores: [9, 7, 8, 7, 8],
  },
  {
    text: "Past me, the influencer who told you to buy this coin sold his bag five minutes ago — you're not early, you're the exit.",
    scores: [9, 7, 8, 7, 8],
  },
  {
    text: "Past me, that margin call at 4 a.m. is not a notification, it's a bill — and you already spent the money paying for the last one.",
    scores: [9, 7, 8, 7, 8],
  },
  {
    text: "Past me, if the trade needs 100x leverage to be worth it, the trade isn't worth it — the casino just lets you borrow the chips.",
    scores: [8, 7, 8, 6, 8],
  },
  {
    text: "Past me, you're one click from longing the top with your emergency fund — emergencies don't wait, but this chart will still be red tomorrow.",
    scores: [9, 7, 8, 7, 7],
  },
  {
    text: "Past me, that 'guaranteed 20% yield' on Anchor is paying you with money printed from nothing — take the 20% and run before May 7.",
    scores: [9, 8, 7, 9, 7],
  },
  {
    text: "Past me, the coin you're about to buy just because the name made you laugh is going to make you cry in a language you don't speak.",
    scores: [8, 6, 8, 6, 8],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function main(): void {
  // Gate: every candidate must be a single line of 1-280 characters.
  for (const c of CANDIDATES) {
    if (c.text.length < 1 || c.text.length > 280 || /\n/.test(c.text)) {
      throw new Error(`Candidate fails the 1-280 character gate: ${c.text}`);
    }
  }

  const ranked = [...CANDIDATES]
    .map((c) => ({ ...c, total: total(c) }))
    .sort((a, b) => b.total - a.total);

  const winner = ranked[0];
  if (!winner) throw new Error("No candidates");

  // Output path: first CLI argument, or /output/entry.txt by default.
  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // Write exactly the winning line — no trailing newline — so the file
  // itself is one line of 1-280 characters, per the competition gate.
  writeFileSync(outPath, winner.text, "utf8");

  console.log(`Winner (${winner.text.length} chars): ${winner.text}`);
  console.log(`\nScore table (weights 5/4/3/2/1, max 150):`);
  for (const c of ranked) {
    console.log(`  ${String(c.total).padStart(3)}  [${c.scores.join(", ")}]  ${c.text}`);
  }
}

main();
