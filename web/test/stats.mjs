// Many quick bot matches: who wins, and how units die (falls vs damage).
import { Match, Phase } from '../src/match.js';
import { BotController } from '../src/bot.js';
const stage = process.argv[2] || 'reef', n = Number(process.argv[3] || 10);
const wins = [0, 0, 0], falls = [0, 0];
for (let seed = 1; seed <= n; seed++) {
  const m = new Match({ stage, seed, headless: true, autoplay: true, makeControllers: () => [new BotController(seed * 3, 1e9), new BotController(seed * 7, 1e9)] });
  m.start();
  for (const u of m.units) { const f = u.onFell; u.onFell = (x) => { falls[x.team]++; f(x); }; }
  let ticks = 0;
  while (m.phase !== Phase.GAME_OVER && ticks < 60 * 60 * 60) { m.physicsTick(); ticks++; }
  wins[m.winner < 0 ? 2 : m.winner]++;
}
console.log(stage, 'wins team0/team1/draw', wins, 'falls', falls);
