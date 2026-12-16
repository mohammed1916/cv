// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Hash Table',
  pattern: 'Drop a block until all distinct',
  templateName: "minimum-number-of-operations-to-have-distinct-elements",
  title: "Minimum Number of Operations to Have Distinct Elements",
  similarProblems: [
    { number: 3396, title: 'Minimum Number of Operations to Make Elements in Array Distinct', relation: 'similar_to', pattern: 'remove a fixed-size prefix until the array is distinct' },
    { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'detect a repeated value with a set' },
  ],
  code: python,
  commonChanges: [
    { name: 'Block size', text: 'Change the block of three to another size by editing one constant.' },
    { name: 'Fast version', text: 'Scan from the right and find the last position with a repeat to compute the count directly.' },
  ],
  patterns: [
    { name: 'Check for repeats', text: 'Use a set to test whether the remaining array has a repeat.' },
    { name: 'Edge case', text: 'If fewer elements remain than the block, drop them all in one step.' },
  ],
};
