import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonPercent, summarizeLessons } from './guidedProgress.js';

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
  const rows = summarizeLessons([
    { number: '13', data: { stage: 'build', steps: { build: 1 }, percent: 40 }, updatedAtMs: 100 },
    { number: '1834', data: { stage: 'solve', steps: {}, percent: 100 }, updatedAtMs: 300 },
    { number: '999', data: { percent: 10 }, updatedAtMs: 500 },
  ], problems);
  assert.deepEqual(rows.map(row => row.number), ['1834', '13']);
  assert.equal(rows[0].complete, true);
  assert.equal(rows[1].percent, 40);
  assert.equal(rows[1].stepsSaved, 1);
});

test('summarizeLessons tolerates malformed percents', () => {
  const rows = summarizeLessons([{ number: '13', data: { percent: 'x' }, updatedAtMs: 1 }], [{ number: '13', title: 'R', slug: 'r' }]);
  assert.equal(rows[0].percent, 0);
});
