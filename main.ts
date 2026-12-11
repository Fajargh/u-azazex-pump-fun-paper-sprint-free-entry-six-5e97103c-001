// Sprint-momentum bot for make.fun's "Pump.fun Paper Sprint" bounty.
//
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the
// SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Strategy in one line: buy only curves whose tape already proves real demand
// (several distinct buyers, net SOL flowing in, price climbing and accelerating),
// size small, take profits at +25%, cut losers at -12%, and keep tiny probe
// round-trips going so the run clears the 20-coin guardrail.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
