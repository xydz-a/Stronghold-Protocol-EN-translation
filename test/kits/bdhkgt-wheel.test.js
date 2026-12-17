// (fork) 截云 掷旧尘: the wheel lands on her facing line one tile short of her range's farthest tile, so the 1.3
// splash reaches the edge of her range (the owner, from the official game, 2026-12-16).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wheelTile } from '../../server/sim/content/kits/ops/ver-bdhkgt.js';
import { COLS } from '../../server/sim/content/kits/shared/version.js';

// A 3-wide range reaching `len` tiles ahead along fwd, clipped to a 10-col board like rangeKeys.
function at(tileR, tileC, fwd, len) {
  const keys = [];
  for (let a = 0; a <= len; a++) for (let s = -1; s <= 1; s++) {
    const r = tileR + fwd[0] * a + fwd[1] * s, c = tileC + fwd[1] * a + fwd[0] * s;
    if (r >= 0 && c >= 0 && c < 10) keys.push(r * COLS + c);
  }
  return { tileR, tileC, fwd, rangeKeys: keys };
}

test('one tile short of the farthest tile, on her own row or column', () => {
  assert.deepEqual(wheelTile(at(5, 2, [0, 1], 4)), [5, 5]);
  assert.deepEqual(wheelTile(at(5, 8, [0, -1], 4)), [5, 5]);
  assert.deepEqual(wheelTile(at(2, 4, [1, 0], 4)), [5, 4]);
});

test('a range cut by the board edge pulls the wheel in; an empty range puts it one ahead', () => {
  assert.deepEqual(wheelTile(at(5, 7, [0, 1], 4)), [5, 8]);
  assert.deepEqual(wheelTile({ tileR: 5, tileC: 2, fwd: [0, 1], rangeKeys: [] }), [5, 3]);
});
