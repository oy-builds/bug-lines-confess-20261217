[![make.fun · u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/oy-builds/bug-lines-confess-20261217/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/oy-builds/bug-lines-confess-20261217/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

# Bug Lines Confess

Entry for the make.fun bounty "Self-Incriminating Bug Lines: The Long Comedy Jam": one funny subject line for a bug report whose reporter is obviously the one at fault.

`main.ts` (Node 22+, zero dependencies) writes the line to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), after checking it against the kit gate: UTF-8, 1–200 characters, single line, not blank.

Run it:

```sh
node main.ts
```
