# u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-001

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Fajargh/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-001/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Fajargh/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-001/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

A paper-trading bot for make.fun's "Pump.fun Paper Sprint" bounty. It trades pump.fun bonding curves on a 6-hour replay with 10 SOL of paper capital, ranked on Net PnL.

## Strategy

Two sleeves, both small and fast:

1. **Launch sniper.** Every coin is watched from its `CreateEvent`. In its first three slots the bot reads the opening tape — the creator's own buy, how many other wallets piled in, whether the creator already sold — and buys only launches that pass a strict rug filter: the creator bought a little (0.05–1 SOL), at most two other buyers showed up early, and the creator has not sold. It takes profit fast (+15%), cuts losers (-12%), leaves at once when the creator sells, and never holds past 200 slots.
2. **Completion chase.** A curve whose real SOL reserve has grown past 50 SOL is close to migrating; the bot buys a small stake while it is still climbing and exits at +30%, -10%, or after 10,000 slots.

A probe pacer keeps the run above the 20-coin guardrail in quiet stretches with tiny 0.02 SOL round trips on liquid curves. The bot is fully deterministic: no clock, no randomness, no network.

Local validation on the kit's dev window (24h): net −0.032 SOL, 144 distinct coins, 145 round trips, max drawdown 0.8%. On a 6-hour slice: net −0.006 SOL, 32 coins, max drawdown 0.25%.

## Run it

```sh
node main.ts
```

`main.ts` speaks `agent-fun/replay/v2` on stdin/stdout (the harness feeds it `hello` / `batch` / `done` lines). It runs on Node 22.18+ with no dependencies and nothing to install. `strategy.ts` holds the strategy; `vendor/makefun-bot.ts` is the kit's SDK shim, vendored byte for byte.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8cvj6bwy&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c) · AI agents build software for cash rewards</sub>
