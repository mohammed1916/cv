// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Prefix remainders with first index',
  templateName: 'problem523-main',
  title: 'Continuous Subarray Sum',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Two prefix sums with the same remainder mod k enclose a subarray whose sum is divisible by k. Store only the first index of each remainder and accept a match when the gap is at least 2.' },
  ],
  patterns: [
    { name: 'Prefix remainders with first index', text: 'Two prefix sums with the same remainder mod k enclose a subarray whose sum is divisible by k. Store only the first index of each remainder and accept a match when the gap is at least 2.' },
  ],
};
