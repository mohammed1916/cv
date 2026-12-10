import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mentionedFocus, splitNarration, changedIndices } from './narrationFocus.js';
import { caseLearningSteps } from './caseLessons.js';

const terms = { hamsters: ['hamster', 'hamsters'], buckets: ['bucket', 'buckets'], house: ['house'] };

test('mentionedFocus returns only the keys the narration names, in term order', () => {
  assert.deepEqual(mentionedFocus('A bucket goes on the right of the hamster.', terms), ['hamsters', 'buckets']);
  assert.deepEqual(mentionedFocus('Nothing named here.', terms), []);
});

test('longer words win over their prefixes (buckets vs bucket)', () => {
  const segments = splitNarration('two buckets', terms);
  assert.deepEqual(segments.find(s => s.key), { text: 'buckets', key: 'buckets' });
});

test('splitNarration keeps every character of the text', () => {
  const text = 'house = 0, buckets = 0 for each hamster.';
  assert.equal(splitNarration(text, terms).map(s => s.text).join(''), text);
});

test('changedIndices lists placements new in the later step', () => {
  assert.deepEqual(changedIndices([1, 3], [1, 2, 3, 5]), [2, 5]);
});

test('case beats carry terms and the focus their narration names', () => {
  const definition = { build: input => ({ input, frames: [
    { node: 'check', cells: ['H', '.'], placed: [], house: 0, buckets: 0 },
    { node: 'right', cells: ['H', '.'], placed: [1], house: 0, buckets: 1 },
  ] }) };
  const beats = caseLearningSteps(definition, [{ id: 'c', input: 'H.', target: 'right', title: 'T',
    rule: 'A bucket goes on the right.' }], {
    describeState: s => `house = ${s.house}`, terms,
  })({ id: 'c' });
  assert.ok(beats[0].focus.includes('buckets'));
  assert.ok(!beats[0].narration.includes('hamster') && !beats[0].focus.includes('hamsters'));
  assert.equal(beats[0].terms, terms);
});
