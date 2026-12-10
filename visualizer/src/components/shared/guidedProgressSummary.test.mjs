import test from 'node:test';
import assert from 'node:assert/strict';
import { entryFor, lessonPercent, summarizeLessons } from './guidedProgress.js';

test('lessonPercent counts finished stages and the current step', () => {
  assert.equal(lessonPercent({ stageIndex: 0, stepIndex: 0, stepCount: 2, stageCount: 4 }), 13);
  assert.equal(lessonPercent({ stageIndex: 2, stepIndex: 4, stepCount: 5, stageCount: 4 }), 75);
  assert.equal(lessonPercent({ stageIndex: 3, stepIndex: 4, stepCount: 5, stageCount: 4 }), 100);
  assert.equal(lessonPercent({ stageIndex: 0, stepIndex: 0, stepCount: 0, stageCount: 0 }), 0);
});

test('lessonPercent never goes above 100 or below 0', () => {
  assert.equal(lessonPercent({ stageIndex: -3, stepIndex: -1, stepCount: 2, stageCount: 2 }), 25);
  assert.equal(lessonPercent({ stageIndex: 9, stepIndex: 99, stepCount: 2, stageCount: 2 }), 100);
});

test('summarizeLessons lists studied lessons, newest first, and skips unknown numbers', () => {
  const problems = [
    { number: '1834', title: 'Single-Threaded CPU', slug: 'single-threaded-cpu' },
    { number: '13', title: 'Roman to Integer', slug: 'roman-to-integer' },
  ];
  const rows = summarizeLessons({
    13: { stage: 'build', steps: { build: 1 }, done: false, updatedAtMs: 100 },
    1834: { stage: 'solve', steps: {}, done: true, updatedAtMs: 300 },
    999: { stage: 'solve', done: false, updatedAtMs: 500 },
  }, problems);
  assert.deepEqual(rows.map(row => row.number), ['1834', '13']);
  assert.equal(rows[0].complete, true);
  assert.equal(rows[1].complete, false);
  assert.equal(rows[1].stage, 'build');
});

test('summarizeLessons tolerates malformed entries', () => {
  const rows = summarizeLessons({ 13: { stage: 7, done: 'yes', updatedAtMs: 'x' } }, [{ number: '13', title: 'R', slug: 'r' }]);
  assert.equal(rows[0].stage, '');
  assert.equal(rows[0].complete, false);
  assert.equal(rows[0].updatedAtMs, 0);
});

test('entryFor reads one problem from the single progress document', () => {
  const doc = { problems: { 13: { stage: 'build', steps: {}, done: false } } };
  assert.deepEqual(entryFor(doc, 13), { stage: 'build', steps: {}, done: false });
  assert.equal(entryFor(doc, 14), null);
  assert.equal(entryFor(undefined, 13), null);
});
