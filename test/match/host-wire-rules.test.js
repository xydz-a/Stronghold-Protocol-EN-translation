// (fork) The lobby rules and the AI seats' bot profiles cross into a match host (server/match/host/proxy.js wireOptions):
// a 规程 room plays in its version's host, and until 2026-12-12 its match ran with every rule off (no Risk tag, no
// cheat, no 本局房间改动 in the info panel) and the default bots, whatever the room had set.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wireOptions } from '../../server/match/host/proxy.js';
import { getVersionData } from '../../server/data.js';
import { normalizeRules, rulesInForce } from '../../shared/rules.js';
import { makeMatch } from './harness.js';

const base = { roomCode: 'ABCD', mode: 'coop', difficulty: 'NORMAL', seats: [], seed: 1, version: 'act3autochess@V3_1_1' };

test('wireOptions carries the rules in force, the bot profiles and the alt-art chance only when set', () => {
  assert.deepEqual(wireOptions({ ...base, lobbyRules: normalizeRules(null), altArtChance: null }), base, 'original rules: payload unchanged');
  const rules = normalizeRules({ ccBoss: 2, ccJunk: 1, extraFunds: true }, undefined, { season: 'act3autochess' });
  const out = JSON.parse(JSON.stringify(wireOptions({ ...base, lobbyRules: rules, botStrategySeats: { 1: 'evobot' }, altArtChance: 'picked' })));
  assert.deepEqual(out.lobbyRules, { extraFunds: true, ccBoss: 2, ccJunk: 1 });
  assert.deepEqual(out.botStrategySeats, { 1: 'evobot' });
  assert.equal(out.altArtChance, 'picked');
});

test('a 规程 match built from the wire options plays with the room\'s rules and shows them in m.public', () => {
  const rules = normalizeRules({ ccBoss: 2, ccLastLine: 1, extraFunds: true }, undefined, { season: 'act3autochess' });
  const wired = JSON.parse(JSON.stringify(wireOptions({ ...base, lobbyRules: rules })));
  const h = makeMatch({ mode: 'solo', difficulty: 'FUNNY', seed: 2, data: getVersionData('act3autochess@V3_1_1'), lobbyRules: wired.lobbyRules }).start();
  assert.deepEqual(rulesInForce(h.m.lobbyRules), ['extraFunds', 'ccBoss', 'ccLastLine']);
  assert.deepEqual(rulesInForce(h.m.publicView().rules), ['extraFunds', 'ccBoss', 'ccLastLine']);
  h.m.dispose();
});
