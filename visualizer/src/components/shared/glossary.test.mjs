import test from 'node:test';
import assert from 'node:assert/strict';
import { narrateWithGlossary, glossaryTerms } from './glossary.js';

test('the first use of a term gives the plain phrase and the technical name', () => {
  assert.match(narrateWithGlossary('Push onto the heap.'), /a pile that always gives back the smallest item, min-heap/);
});
test('sentences without terms are unchanged', () => {
  assert.equal(narrateWithGlossary('no terms here'), 'no terms here');
});
test('terms are found once each, in order of appearance', () => {
  assert.deepEqual(glossaryTerms('a queue and a heap').map(t => t.term), ['queue', 'heap']);
});
