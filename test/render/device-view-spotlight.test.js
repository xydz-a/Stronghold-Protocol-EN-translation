// (fork, 2026-12-15) A DeviceView (render/units.js: a crate / turret box without a model) has no `root` container, and
// the inspect spotlight (render/app.js) read `v.root.alpha` for every view in the frame loop: on a map with a box the
// frame threw "v.root is undefined" every tick, so each view after the box stopped updating (the owner's report: the
// enemies invisible, the attack effects frozen). Every `v.root` use in app.js's view loops must skip a rootless view.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const APP = readFileSync(new URL('../../public/js/render/app.js', import.meta.url), 'utf8').split('\n');
const UNITS = readFileSync(new URL('../../public/js/render/units.js', import.meta.url), 'utf8');

test('a DeviceView has no root container (the case the guard is for)', () => {
  const dv = UNITS.slice(UNITS.indexOf('export class DeviceView'), UNITS.indexOf('  sync(s) {', UNITS.indexOf('export class DeviceView')));
  assert.ok(dv.length > 0);
  assert.doesNotMatch(dv, /this\.root\s*=/);
});

test('every v.root access in render/app.js is guarded by a v.root check a few lines up', () => {
  const bad = [];
  APP.forEach((line, i) => {
    if (!/\bv\.root\.\w/.test(line) || /^\s*\/\//.test(line)) return;
    const near = APP.slice(Math.max(0, i - 8), i + 1).join('\n');
    if (!/v\.root\)|!v\.root|&& v\.root|if \(v\.root\)/.test(near)) bad.push(`${i + 1}: ${line.trim()}`);
  });
  assert.deepEqual(bad, []);
});
