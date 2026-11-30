import test from 'node:test';
import assert from 'node:assert/strict';
import { visualizerAccessBlocked } from './policy.js';

test('visualizers are blocked for signed-out visitors when sign-in is required', () => {
  assert.equal(visualizerAccessBlocked(null, true), true);
  assert.equal(visualizerAccessBlocked(undefined, true), true);
});

test('signed-in visitors and development builds are never blocked', () => {
  assert.equal(visualizerAccessBlocked({ uid: 'signed-in' }, true), false);
  assert.equal(visualizerAccessBlocked(null, false), false);
});
