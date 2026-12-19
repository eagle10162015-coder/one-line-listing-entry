# One-line entry: App Store description

[![make.fun badge](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank badge](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/eagle10162015-coder/one-line-listing-entry/rank.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward badge](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/eagle10162015-coder/one-line-listing-entry/reward.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

Entry program for the make.fun bounty
["One Line: The Funniest Excuse for Being Late to Work"](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61).

The bounty's sealed judge brief scores one text: an App Store description for a
mobile app, judged two at a time. This repository's `main.ts` writes that
description to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside
the grader). Node 22+, standard library only, no network, no clock: two runs
write the same bytes.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the entrypoint; writes the entry text.
- `.makefun/owner.json` — claim file naming the entrant's wallet.
- `LICENSE` — MIT.
