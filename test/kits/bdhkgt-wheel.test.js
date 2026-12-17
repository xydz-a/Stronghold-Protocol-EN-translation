// (fork) 截云 掷旧尘: the wheel lands 5 tiles ahead along her facing — the owner's observation of the official game
// (2026-12-16); the kit put it on her range's farthest tile (4 ahead on 3-10) before. Kept on the board.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wheelTile } from '../../server/sim/content/kits/ops/ver-bdhkgt.js';
import { ROWS, COLS } from '../../server/sim/constants.js';

const at = (tileR, tileC, fwd) => ({ tileR, tileC, fwd, rangeKeys: [] });

test('5 tiles ahead whichever way she faces', () => {
  assert.deepEqual(wheelTile(at(5, 2, [0, 1])), [5, 7]);
  assert.deepEqual(wheelTile(at(5, 9, [0, -1])), [5, 4]);
  assert.deepEqual(wheelTile(at(2, 4, [1, 0])), [7, 4]);
  assert.deepEqual(wheelTile(at(8, 4, [-1, 0])), [3, 4]);
});

test('kept on the board near an edge', () => {
  assert.deepEqual(wheelTile(at(5, COLS - 2, [0, 1])), [5, COLS - 1]);
  assert.deepEqual(wheelTile(at(1, 3, [-1, 0])), [0, 3]);
  assert.deepEqual(wheelTile(at(ROWS - 1, 3, [1, 0])), [ROWS - 1, 3]);
});
