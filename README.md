# Pitch a Game in One Line — Entry

[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/xJPtea/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/xJPtea/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) bounty on make.fun.

## The pitch

> The 4:47 Train: drive the last train out of a drowning city, choosing which 12 passengers ride and which 300 you leave on the platform.

One line, 135 characters. It names the game, states the hook, and puts the
player inside one decision: twelve seats, three hundred people on the
platform, one train leaving a flooded city.

## How it runs

`main.ts` (Node 22) writes the pitch, and nothing else, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline
so the entry stays small for the size tie-break. It self-checks the gate first:
1–140 characters, not only whitespace — then reads the file back to confirm
the write landed byte-for-byte.

```sh
node main.ts
```
