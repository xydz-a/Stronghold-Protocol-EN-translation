// test/render/context-restore.test.js — the field view after its WebGL context is lost and restored (a phone's screen
// going off; the owner's report of 2026-11-29: garbled sprites over the field after waking the phone). The official
// effects draw into the Pixi canvas's context with GL objects of their own (render/vfx/gl.js): render/app.js drops them
// on Pixi's contextChange (the units' GPU Spine, render/spinegpu.js, rebuilds its own there; the impostor atlas is gone,
// YuriRestia's staging 2026-12-14).
// Browser counterpart: test/render/context-restore.browser.test.js (RENDER_E2E: a real loss in headless Chrome).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');

test('render/app.js rebuilds the effects on Pixi\'s contextChange', () => {
  const app = read('public/js/render/app.js');
  const at = app.indexOf('const onContextChange = {');
  assert.ok(at > 0, 'a contextChange listener');
  const block = app.slice(at, app.indexOf('\n  };', at));
  // (fork) no separate terrain effects renderer: the fork's grass loops run on ofx
  for (const call of ['ofx.contextLost()', 'trapOfx.contextLost()']) assert.ok(block.includes(call), call);
  assert.match(app, /app\.renderer\.runners\.contextChange\.add\(onContextChange\)/, 'registered on the renderer');
  assert.match(app, /app\.view\.addEventListener\?\.\('webglcontextlost', onGlLost\)/, 'losses counted for the report');
  assert.match(app, /units: views\.size, glLost,/, 'stats() carries the count');
});

test('the official effects draw nothing on a lost context and drop their objects on contextLost', async () => {
  const sys = read('public/js/render/vfx/system.js');
  const at = sys.indexOf('renderPass(pass, renderer, selectedItems = null) {');
  const body = sys.slice(at, sys.indexOf('\n  }\n', at));
  assert.match(body, /gl\.isContextLost\(\)\) return;/, 'renderPass returns on a lost context');
  assert.ok(body.indexOf('isContextLost') < body.indexOf('new FxGL('), 'before a renderer could be built on it');
  assert.match(sys, /contextLost\(\) \{\s*this\.glr = null;\s*this\.lib\.dropImages\(\);/, 'contextLost drops the GL renderer and the uploaded images');
});
