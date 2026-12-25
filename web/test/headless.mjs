// Two bots play a whole match without a screen: node web/test/headless.mjs [stage] [seed]
import { Match, Phase } from '../src/match.js';
import { BotController } from '../src/bot.js';
import { S } from '../src/settings.js';

const stage = process.argv[2] || 'drift';
const seed = Number(process.argv[3] || 12345);
const verbose = process.argv.includes('-v');
S.lang = 'en';
const m = new Match({
  stage, seed, autoplay: true, headless: true,
  makeControllers: () => [new BotController(seed + 1, 1e9), new BotController(seed + 2, 1e9)],
  log: verbose ? (s) => console.log(s) : null,
});
const t0 = Date.now();
m.start();
let ticks = 0;
while (m.phase !== Phase.GAME_OVER && ticks < 60 * 60 * 90) { m.physicsTick(); ticks++; }
console.log(`${stage} seed ${seed}: winner ${m.winner} after ${m.turn_number} turns, ${m.round_number} rounds, ${(ticks / 60).toFixed(0)} s game time, ${Date.now() - t0} ms; hp ${m.units.map((u) => u.hp).join(",")}`);
