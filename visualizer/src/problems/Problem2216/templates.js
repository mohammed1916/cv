// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single pass with a write pointer that keeps a value only when it fits the parity and difference rules.
import { python } from './algorithm';

const SIMILAR = [
  { number: 26, title: 'Remove Duplicates from Sorted Array', relation: 'similar_to', pattern: 'a write pointer that keeps only the valid values' },
  { number: 27, title: 'Remove Element', relation: 'similar_to', pattern: 'a write pointer over an array' },
  { number: 80, title: 'Remove Duplicates from Sorted Array II', relation: 'variation_of', pattern: 'a keep rule that allows two copies' },
];

export const template = {
  category: 'Array',
  pattern: 'Greedy removal with a parity rule',
  templateName: 'greedy-parity-removal',
  title: 'Minimum deletions to make array beautiful',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other parity', text: 'Change the rule for the index parity.' },
    { name: 'Count kept', text: 'Return the kept length instead.' },
    { name: 'Delete in place', text: 'Use a write pointer to remove in one pass.' },
  ],
  patterns: [
    { name: 'Keep a value at an even slot', text: 'A value is kept only when its position in the kept list is even.' },
    { name: 'Pairs must differ', text: 'Adjacent kept values must differ, so a clash forces a deletion.' },
    { name: 'Odd length', text: 'The final length must be even, so one more removal may be needed.' },
  ],
};
