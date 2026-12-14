// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template walks two parallel lists once, and writes each key only the first time it appears in a map.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map is filled as the list is walked, and a lookup decides what to keep' },
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'a set of seen keys decides which values are kept' },
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'a count map built in one pass, then checked for a property' },
];

export const template = {
  category: 'Hash Map',
  pattern: 'Parallel lists, first writer wins',
  templateName: 'parallel-lists-first-key',
  title: 'Build a map from two lists',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Last value wins', text: 'Overwrite on every write, or walk the lists in reverse, which keeps the last value instead of the first.' },
    { name: 'Different key normalisation', text: 'Convert keys with another rule before the lookup; the first-writer rule stays.' },
    { name: 'Return value', text: 'Return the list of skipped positions alongside the object.' },
  ],
  patterns: [
    { name: 'First writer wins', text: 'Checking for the key before writing means the first position decides the value.' },
    { name: 'Keys are normalised', text: 'Keys are compared after conversion to strings, so different types can collide on purpose.' },
    { name: 'One pass', text: 'Both lists are walked once, so the cost is linear in the number of pairs.' },
  ],
};
