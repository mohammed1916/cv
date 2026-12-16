// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'replace a number by a digit-based sum until it repeats or settles' },
  { number: 2521, title: 'Distinct Prime Factors of Product of Array', relation: 'similar_to', pattern: 'factor numbers by trial division' },
];

export const template = {
  category: "Array",
  pattern: "Trial division each step",
  templateName: "smallest-value-after-replacing-with-sum-of-prime-factors",
  title: "Smallest Value After Replacing With Sum of Prime Factors",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Faster factoring', text: 'Precompute smallest prime factors with a sieve when many values are processed.' },
    { name: 'Other replacement', text: 'A different digit-based rule keeps the same loop until the value stops changing.' },
  ],
  patterns: [
    { name: 'Replace and repeat', text: 'Replace the number by the sum of its prime factors with repeats, and stop when the value stays the same.' },
    { name: 'Prime stays', text: 'A prime number maps to itself, which ends the loop.' },
  ],
};
