// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2630, title: 'Memoize II', relation: 'variation_of', pattern: 'cache keyed by exact argument identity' },
  { number: 146, title: 'LRU Cache', relation: 'general_pattern', pattern: 'cache lookups before recomputing' },
];

export const template = {
  category: 'JavaScript',
  pattern: 'Cache keyed by arguments',
  templateName: 'problem2623-main',
  title: 'Memoize',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Weak cache', text: 'Dropping entries keyed by objects needs a weak map to avoid leaks.' },
    { name: 'Argument order', text: 'Keys that ignore order need a sorted key.' },
  ],
  patterns: [
    { name: 'Cache by args', text: 'Use the argument list as the cache key.' },
    { name: 'Count calls', text: 'Count real calls to see how many repeats were saved.' },
  ],
};
