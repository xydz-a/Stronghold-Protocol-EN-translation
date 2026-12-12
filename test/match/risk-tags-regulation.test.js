// test/match/risk-tags-regulation.test.js — (fork) the SPA-CC Risk tags 规程 offers (shared/rules.js `seasons`), every one
// at its top level, through whole 第三期下半 matches with the real simulation: co-op to the Final Assault (boosted LP;
// +400 % boss HP keeps it from the Hidden Core) and solo to the end, with zero match-engine errors and the invariants at
// every phase. The tags make the bosses much stronger, so a boss field may time out and be handed over (an
// "implausible" result): that is the tag working, not an error, so the honest-client checks of
// test/match/fullmatchRun.js are not asserted here.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getVersionData } from '../../server/data.js';
import { PHASE } from '../../shared/constants.js';
import { RULES, ruleOffered } from '../../shared/rules.js';
import { makeMatch, checkInvariants } from './harness.js';

const data = getVersionData('act3autochess@V3_1_1');
/** every Risk tag 规程 offers at its top level (a tag group: its last node) */
const TOP = Object.freeze(Object.fromEntries(RULES.filter((r) => r.category === 'risk' && ruleOffered(r.key, 'act3autochess'))
  .map((r) => [r.key, r.risk.length - 1])));

function run({ mode, difficulty, humans, bots, seed }) {
  const h = makeMatch({ mode, difficulty, humans, bots, seed, data, lobbyRules: TOP, captureFrames: false, checkFrames: true, clientCombat: true, pace: 'instant' });
  h.autoHumans();
  const m = h.m;
  m.start();
  let last = '', boosted = false, maxRound = 0;
  h.run(() => {
    const key = `${m.phase}:${m.round}`;
    if (key !== last) {
      last = key;
      maxRound = Math.max(maxRound, m.round);
      checkInvariants(m);
      if (!boosted && m.phase === PHASE.PREP && m.round === 1) { boosted = true; for (const ps of m.players.values()) ps.lp = 5000; }
    }
    return h.ended != null;
  }, { maxSteps: 5e6 });
  assert.ok(h.ended, `${mode}/${difficulty}/${seed}: match did not end (${m.phase} R${m.round})`);
  assert.equal(m.phase, PHASE.RESULT);
  assert.equal(m.errorCount, 0, `match errors ${JSON.stringify(m.errors.slice(0, 2))}`);
  assert.deepEqual(h.sched.errors, []);
  assert.deepEqual(h.logs.error.filter((l) => !l.startsWith('[sim]')), [], 'no engine errors');
  assert.deepEqual(h.badFrames, [], 'every frame is JSON-safe');
  assert.equal(m.dispatcher.errors, 0);
  assert.deepEqual(Object.fromEntries(Object.keys(TOP).map((k) => [k, m.lobbyRules[k]])), TOP, 'every tag in force');
  return { m, maxRound };
}

test('第三期下半, every Risk tag 规程 offers at its top: co-op to the Final Assault, zero errors', () => {
  assert.ok(Object.keys(TOP).length >= 15);
  const { maxRound } = run({ mode: 'coop', difficulty: 'NORMAL', humans: 1, bots: 1, seed: 7 });
  assert.ok(maxRound >= 14, `reached the Final Assault (round ${maxRound})`);
});

test('第三期下半 solo, the same tags: to RESULT with zero errors', () => {
  run({ mode: 'solo', difficulty: 'FUNNY', humans: 1, bots: 0, seed: 3 });
});
