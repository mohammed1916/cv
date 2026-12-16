// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Recursive filter',
  templateName: 'problem2823-main',
  title: 'Deep Object Filter',
  similarProblems: [
    { number: 2705, title: 'Compact Object', relation: 'similar_to', pattern: 'recursively drop entries from a nested JSON value' },
    { number: 2625, title: 'Flatten Deeply Nested Array', relation: 'similar_to', pattern: 'recurse into nested arrays and rebuild the result' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Filter each child, keep it when something remains, and rebuild the container.' },
    { name: 'Keep empty containers', text: 'Return an empty container instead of undefined when nothing survives, by dropping the emptiness check.' },
  ],
  patterns: [
    { name: 'Recursive filter', text: 'Filter each child, keep it when something remains, and rebuild the container.' },
    { name: 'Predicate on leaves only', text: 'The test runs on plain values; containers survive only if a descendant passes.' },
  ],
};
