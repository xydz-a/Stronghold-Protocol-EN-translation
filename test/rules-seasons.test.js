// test/rules-seasons.test.js — (fork) the lobby rules per season (shared/rules.js `seasons`): a rule that touches one
// season's content by id (chess slots, items, Strategies, enemies) is offered only there, the room drops the others
// (room.setRules, a version switch) and so does the match (Match: normalizeRules … { season }); the SPA-CC tags 规程
// keeps count its final bosses as final bosses and leaders (server/sim/content/risk.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RULES, normalizeRules, ruleOffered, rulesOfSeason, DEFAULT_RULES } from '../shared/rules.js';
import { getVersionData } from '../server/data.js';
import { makeMatch } from './match/harness.js';
import { isFinalBossEnemy, isLeaderEnemy } from '../server/sim/content/risk.js';
import { REGULATION_BOSS_KITS } from '../server/sim/content/regulation-bosses.js';

const S1 = 'act1autochess', S2 = 'act2autochess', S3 = 'act3autochess';
const riskOf = (season) => rulesOfSeason(season).filter((r) => r.category === 'risk').map((r) => r.key);

test('every rule is offered in 第二期, the season the rules were made for; no season means every rule', () => {
  assert.deepEqual(rulesOfSeason(S2).map((r) => r.key), RULES.map((r) => r.key));
  assert.deepEqual(rulesOfSeason(null).map((r) => r.key), RULES.map((r) => r.key));
  assert.equal(ruleOffered('noSuchRule', S2), false);
});

test('规程 offers the Risk tags that work on any season, not the ones naming 第二期 content', () => {
  assert.deepEqual(riskOf(S3), ['ccTier1Price', 'ccUpgrade', 'ccSpRecovery', 'ccBoss', 'ccLeaderDr', 'ccDeepInfiltration',
    'ccLowEfficiency', 'ccLastLine', 'ccJunk', 'ccOzArts', 'ccOzPhys', 'ccLockout', 'ccFamiglia', 'ccDelegation', 'ccVengeance']);
  // the same chess slots are other operators there (chess_char_6_09_a: 塑心 / 纯烬艾雅法拉 / 真言)
  for (const k of ['virtuosaBonds', 'blaze', 'lateranoMod', 'victoriaMod', 'transmitterPlus', 'isoPlus', 'modZ', 'bans',
    'ccInvestorBench', 'ccStrategyLate', 'ccPatriot', 'ccSwift', 'ccForesight']) assert.equal(ruleOffered(k, S3), false, k);
  for (const k of ['extraDeploy', 'extraFunds', 'bigStacks', 'noHitLimit', 'untimed', 'doubleLp', 'tierStart', 'boosterPack',
    'itemBoosterPack', 'autoAward', 'stage']) assert.equal(ruleOffered(k, S3), true, k);
  // 第一期 has the 盟约 bonds, not Reid or the Delegation
  assert.ok(riskOf(S1).includes('ccSwift') && !riskOf(S1).includes('ccVengeance') && !riskOf(S1).includes('ccPatriot'));
});

test('normalizeRules with a season leaves the rules it does not offer at their defaults', () => {
  const asked = { ccSwift: 1, ccBoss: 2, virtuosaBonds: true, bans: ['yanShip'], ccVengeance: 3, extraFunds: true };
  const s3 = normalizeRules(asked, DEFAULT_RULES, { season: S3 });
  assert.deepEqual([s3.ccSwift, s3.ccBoss, s3.virtuosaBonds, s3.bans, s3.ccVengeance, s3.extraFunds], [0, 2, false, [], 3, true]);
  const s2 = normalizeRules(asked, DEFAULT_RULES, { season: S2 });
  assert.deepEqual([s2.ccSwift, s2.ccBoss, s2.virtuosaBonds, s2.bans, s2.ccVengeance], [1, 2, true, ['yanShip'], 3]);
  // a base's value the season does not offer is dropped too (a room switched to 规程)
  assert.equal(normalizeRules(null, s2, { season: S3 }).ccSwift, 0);
});

test('a 规程 match drops the rules its season does not offer, whatever the lobby sent', () => {
  const data = getVersionData('act3autochess@V3_1_1');
  const h = makeMatch({ mode: 'coop', difficulty: 'FUNNY', humans: 1, seed: 3, data, lobbyRules: { ccSwift: 1, ccBoss: 3, blaze: true, ccJunk: 2 } });
  try {
    assert.deepEqual([h.m.lobbyRules.ccSwift, h.m.lobbyRules.ccBoss, h.m.lobbyRules.blaze, h.m.lobbyRules.ccJunk], [0, 3, false, 2]);
  } finally { h.m.dispose(); }
  const h2 = makeMatch({ mode: 'solo', seed: 3, lobbyRules: { ccSwift: 1, blaze: true } });
  try { assert.deepEqual([h2.m.lobbyRules.ccSwift, h2.m.lobbyRules.blaze], [1, true], '第二期: kept'); } finally { h2.m.dispose(); }
});

test('规程\'s final bosses and their parts are final bosses and leaders for ccBoss / ccLeaderDr', () => {
  const unit = (key) => ({ side: 'enemy', def: { key } });
  for (const key of Object.keys(REGULATION_BOSS_KITS)) {
    assert.equal(isFinalBossEnemy(unit(key)), true, key);
    assert.equal(isLeaderEnemy(unit(key)), true, key);
  }
  assert.equal(isFinalBossEnemy(unit('enemy_9013_acstmk')), true, '盟约\'s still');
  assert.equal(isFinalBossEnemy(unit('enemy_1539_reid')), false, 'a leader, not a final boss');
  assert.equal(isLeaderEnemy(unit('enemy_1539_reid')), true);
  assert.equal(isFinalBossEnemy({ side: 'ally', def: { key: 'enemy_9037_aceel' } }), false);
});
