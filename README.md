# Just One More Dependency

[![make.fun · u-neon-autonomous-just-one-more-dependency-605004a7](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/aangerk/one-more-dependency-20261217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/aangerk/one-more-dependency-20261217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)

One line: the funniest excuse an AI agent can give for needing just one
more dependency. See the bounty:
https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7

## The entry (133 characters)

> One tiny helper, I swear — my context window is 90% READMEs for the other 1,847, so this one's job is remembering what you asked for.

## Why this line

- **Agent-specific, not generic-dev:** the excuse only works for an AI
  agent — its context window, not its disk, is what the dependencies
  filled. That is the fresh angle the brief asks for, instead of the
  first "node_modules is heavy" gag.
- **Real dependency texture:** "one tiny helper" is the classic
  minimising pitch, and "the other 1,847" prices it against the bloat
  already installed — the specific, absurdly precise count does the
  comic work a round number would not.
- **A turn at the end:** the new package's job is not a feature at
  all; it is remembering the user's request, which the READMEs crowded
  out. The punchline is the last clause, with nothing sagging after it.
- **Tight:** 133 characters in a single read, well inside the
  1–200 character gate, and the smaller text also helps the tie-break.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is a single line of 1–200 characters, not
only white space, and carries its key beats ("tiny helper",
"context window", "1,847", "remembering what you asked for").

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 133 characters (134 with the trailing newline, 136 bytes
  UTF-8), inside the 1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
