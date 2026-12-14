// (fork) The battleSpeed lobby rule (shared/rules.js, the owner's request of 2026-12-13): the battles of the match run
// at 3× / 4× / 6× instead of the original 2× (Match gameSpeed); prep and shop timers are untouched. Not a cheat.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRules, rulesInForce, ruleLabels, battleSpeedOf, BATTLE_SPEEDS, ruleOffered } from '../../shared/rules.js';
import { GAME_SPEED } from '../../server/match/fields.js';
import { getVersionData } from '../../server/data.js';
import { makeMatch } from './harness.js';

test('the rule: original first, offered in every season, neutral, only the listed speeds', () => {
  assert.equal(BATTLE_SPEEDS[0], String(GAME_SPEED));
  assert.equal(normalizeRules(null).battleSpeed, '2');
  assert.deepEqual(rulesInForce(normalizeRules(null)), []);
  const r = normalizeRules({ battleSpeed: '4' });
  assert.deepEqual(rulesInForce(r), ['battleSpeed']);
  assert.deepEqual(ruleLabels(r), { cheats: false, seeded: false, risk: 0 });
  assert.equal(battleSpeedOf(r), 4);
  assert.equal(battleSpeedOf(normalizeRules({ battleSpeed: '5' })), null, 'not a listed speed: the original');
  assert.equal(battleSpeedOf(normalizeRules({ battleSpeed: 4 })), null, 'a number is not an option');
  for (const s of ['act1autochess', 'act2autochess', 'act3autochess']) assert.equal(ruleOffered('battleSpeed', s), true, s);
});

test('a match plays its battles at the room\'s speed, 规程 too', () => {
  const plain = makeMatch({ mode: 'solo', seed: 1 }).start();
  assert.equal(plain.m.gameSpeed, GAME_SPEED);
  plain.m.dispose();
  const fast = makeMatch({ mode: 'solo', seed: 1, lobbyRules: { battleSpeed: '6' } }).start();
  assert.equal(fast.m.gameSpeed, 6);
  fast.m.dispose();
  const s3 = makeMatch({ mode: 'solo', difficulty: 'FUNNY', seed: 1, data: getVersionData('act3autochess@V3_1_1'), lobbyRules: { battleSpeed: '3' } }).start();
  assert.equal(s3.m.gameSpeed, 3);
  s3.m.dispose();
});
