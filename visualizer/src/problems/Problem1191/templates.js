// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'kadane over repeats' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'kadane over repeats' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'kadane over repeats' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Kadane over repeats',
  templateName: 'kadane-repeat',
  title: 'K-Concatenation Maximum Sum',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Repeat count', text: 'Test one, two and k copies.' },
    { name: 'Empty', text: 'Allow or forbid the empty subarray.' },
  ],
  patterns: [
    { name: 'Kadane', text: 'Track the best sum ending here.' },
    { name: 'Total sum shortcut', text: 'Skip middle copies analytically.' },
  ],
};
