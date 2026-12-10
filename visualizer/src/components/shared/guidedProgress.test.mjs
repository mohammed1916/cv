import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeProgress, fromRemoteDoc, toRemoteDoc } from './guidedProgress.js';

const IDS = ['problem', 'intuition', 'implementation'];

test('keeps the furthest step per stage across devices', () => {
  const merged = mergeProgress({ stage: 'intuition', problem: 3, intuition: 1 }, { stage: 'intuition', problem: 1, intuition: 4 }, IDS);
  assert.deepEqual(merged, { stage: 'intuition', problem: 3, intuition: 4 });
});

test('takes the later stage even when its step index is lower', () => {
  const merged = mergeProgress({ stage: 'problem', problem: 9 }, { stage: 'implementation', implementation: 0 }, IDS);
  assert.equal(merged.stage, 'implementation');
  assert.equal(merged.problem, 9);
  assert.equal(merged.implementation, 0);
});

test('never moves a learner back to an earlier stage', () => {
  const merged = mergeProgress({ stage: 'implementation' }, { stage: 'problem' }, IDS);
  assert.equal(merged.stage, 'implementation');
});

test('a missing side is ignored and unknown stages fall back to local', () => {
  assert.deepEqual(mergeProgress({ stage: 'problem', problem: 2 }, {}, IDS), { stage: 'problem', problem: 2 });
  assert.deepEqual(mergeProgress({}, { stage: 'problem', problem: 5 }, IDS), { stage: 'problem', problem: 5 });
  assert.equal(mergeProgress({ stage: 'other' }, { stage: 'unknown' }, IDS).stage, 'other');
});

test('ignores malformed indexes', () => {
  const merged = mergeProgress({ problem: -1, intuition: 'x' }, { problem: 2, intuition: 1.5 }, IDS);
  assert.deepEqual(merged, { problem: 2 });
});

test('round-trips through the remote document shape', () => {
  const local = { stage: 'intuition', problem: 3, intuition: 1 };
  const remote = toRemoteDoc(local, true);
  assert.deepEqual(remote, { stage: 'intuition', steps: { problem: 3, intuition: 1 }, done: true });
  assert.deepEqual(fromRemoteDoc(remote), local);
});

test('remote conversion drops malformed data and tolerates empty documents', () => {
  assert.deepEqual(fromRemoteDoc(undefined), {});
  assert.deepEqual(fromRemoteDoc({ stage: 7, steps: { problem: 'a', intuition: 2, stage: 1 } }), { intuition: 2 });
  assert.deepEqual(toRemoteDoc({}), { steps: {}, done: false });
});
