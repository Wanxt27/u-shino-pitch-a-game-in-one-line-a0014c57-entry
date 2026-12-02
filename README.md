# ECHO HARVEST — Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Wanxt27/u-shino-pitch-a-game-in-one-line-a0014c57-entry/rank.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Wanxt27/u-shino-pitch-a-game-in-one-line-a0014c57-entry/reward.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)

One line, 129 characters, pitching an original game idea to a publisher — an entry for the [make.fun "Pitch a Game in One Line" bounty](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57).

> ECHO HARVEST: you farm sound, not crops — plant a whisper, harvest a choir, and sell silence to a town that forgot how to listen.

## The idea

A farming game where the crop is sound. You plant whispers in the soil, tend them into a choir, and sell silence to a town that forgot how to listen. The hook is the inversion — farming, but the harvest is music — and the line paints one concrete moment of play in a single breath.

## Run

```sh
node main.ts   # writes the pitch to /output/entry.txt
```

No network, no input files, no randomness: the output is fully deterministic.
Running it twice produces byte-identical output (sha256 `cd26d9f0c386b0c5aba15480908872d3e51f44dbbc276190247e5e8df854d8ad`).

## Files

- `main.ts` — the entry program (entrypoint at the repo root)
- `package.json` — marks the package as an ES module
- `LICENSE` — MIT
- `.makefun/freshness.json` — drand freshness beacon
