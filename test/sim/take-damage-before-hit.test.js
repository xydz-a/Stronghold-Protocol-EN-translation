// (fork) TAKE_DAMAGE before the hit — the owner's deliberate deviation of 2026-12-13 (skills.js onAboutToBeHit, attack/hit.js):
// a ready 重装 skill opens on the hit about to land, so that hit already meets its buffs. Officially it opens once the hit
// has landed, and the first enemy attack on a waiting 重装 went through at the unbuffed DEF.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeBattle, enemyRec } from '../helpers/battleHarness.js';

const CUORA = 'chess_char_3_16_a';   // 蛇屠箱 壳状防御: TAKE_DAMAGE, DEF +75 %

function setup() {
  const h = makeBattle({ seed: 1, timeLimit: 60, autoFinish: false, captureNoisy: true,
    defs: { enemies: { far: enemyRec({ key: 'far', hp: 1e6, atk: 0, speed: 0 }) } },
    units: [{ uid: 1, chessId: CUORA, row: 10, col: 2 }] });
  h.step();
  const u = h.unit(1);
  const e = h.spawn('far', { pos: [1, 9] });   // out of every range: only the hit can open the skill
  h.run(4);   // past the automatic operations' cooldown of the battle start (constants.js AUTO_OP_COOLDOWN)
  return { h, u, e };
}

test('a ready TAKE_DAMAGE skill opens before the hit and the hit meets its DEF', () => {
  const { h, u, e } = setup();
  assert.equal(u.skill.rule, 'TAKE_DAMAGE');
  u.skill.setSpTotal(u.skill.spCost);
  const def0 = u.s.def;
  const hp0 = u.hp;
  h.battle.dealDamage({ source: e, target: u, amount: 3000, type: 'phys' });
  assert.equal(u.skill.active, true, 'opened by the hit');
  assert.ok(u.s.def > def0 * 1.5, `DEF up: ${def0} → ${u.s.def}`);
  const taken = hp0 - u.hp;
  assert.ok(Math.abs(taken - Math.max(3000 - u.s.def, 150)) < 1, `the hit met the buffed DEF: took ${taken}, DEF ${u.s.def}`);
  assert.equal(h.battle.errorCount, 0);
});

test('a skill not ready yet does not open, and opens before the next hit once ready', () => {
  const { h, u, e } = setup();
  u.skill.setSpTotal(0);
  h.battle.dealDamage({ source: e, target: u, amount: 100, type: 'phys' });
  assert.equal(u.skill.active, false);
  u.skill.setSpTotal(u.skill.spCost);
  h.battle.dealDamage({ source: e, target: u, amount: 100, type: 'phys' });
  assert.equal(u.skill.active, true);
});

test('element damage (a gauge) does not open it', () => {
  const { h, u, e } = setup();
  u.skill.setSpTotal(u.skill.spCost);
  h.battle.dealDamage({ source: e, target: u, amount: 100, type: 'element', element: 'burn' });
  assert.equal(u.skill.active, false);
});
