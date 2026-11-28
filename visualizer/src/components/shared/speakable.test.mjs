import test from 'node:test';
import assert from 'node:assert/strict';
import {speakable} from './speakable.js';
import {buildNarrationScript} from './tutorialNarration.js';
import {buildTrace,buildAlternativeTrace} from '../../problems/Problem1606/algorithm.js';
import {serverTutorial} from '../../problems/Problem1606/tutorial.js';

test('notation becomes words', () => {
  assert.equal(speakable('free[1] = 1'), 'free at index 1 equals 1');
  assert.equal(speakable('grid[2][3]'), 'grid at row 2, column 3');
  assert.equal(speakable('[1, 6)'), 'from 1 up to 6');
  assert.equal(speakable('queue [3, 5, 7]'), 'queue 3, 5 and 7');
  assert.equal(speakable('Queue: []'), 'Queue: nothing');
  assert.equal(speakable('finish 4 ≤ 4'), 'finish 4 is at most 4');
  assert.equal(speakable('left 0 < right 2'), 'left 0 is less than right 2');
  assert.equal(speakable('S2 → R1', [[/\bS(\d+)/g, 'server $1'], [/\bR(\d+)/g, 'request $1']]), 'server 2 to request 1');
});

test('1606 narration never reads symbols aloud and explains each reason once', () => {
  const input = {k: 3, arrival: [1, 2, 3, 4, 5, 6], load: [5, 2, 3, 3, 3, 1]};
  for (const build of [buildTrace, buildAlternativeTrace]) {
    const script = buildNarrationScript(build(input), serverTutorial);
    for (const beat of script) assert.doesNotMatch(beat.text, /[[\]{}()<>=≤≥→]|\bS\d|\bR\d/, beat.key + ': ' + beat.text);
    const reasons = script.filter(b => b.kind === 'reason').map(b => b.text);
    assert.equal(new Set(reasons).size, reasons.length, 'a spoken reason repeats');
  }
});
