import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'sliding window that counts every valid start' },
  { number: 930, title: 'Binary Subarrays With Sum', relation: 'similar_to', pattern: 'count subarrays by a running measure' },
  { number: 992, title: 'Subarrays with K Different Integers', relation: 'similar_to', pattern: 'window counts maintained with a frequency map' },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-the-number-of-good-subarrays",
  title: "Count the Number of Good Subarrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'At most k', text: 'Counting windows with fewer than k pairs is the complement, so subtract from all subarrays.' },
    { name: 'Other pair rule', text: 'A different pair test changes only how the pair count updates when an element enters or leaves.' },
  ],
  patterns: [
    { name: 'Window pair count', text: 'Adding a value adds as many pairs as its current frequency.' },
    { name: 'Count each start', text: 'Once a window has k pairs, every longer right end also works.' },
  ],
};
