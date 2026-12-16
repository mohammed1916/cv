// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Hash Table',
  pattern: 'Walk multiples of k',
  templateName: "smallest-missing-multiple-of-k",
  title: "Smallest Missing Multiple of K",
  similarProblems: [
    { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'smallest value absent from a list' },
    { number: 1539, title: 'Kth Missing Positive Number', relation: 'similar_to', pattern: 'count absent values in order' },
    { number: 2554, title: 'Maximum Number of Integers to Choose From a Range I', relation: 'similar_to', pattern: 'walk values in order with a set to skip' },
  ],
  code: python,
  commonChanges: [
    { name: 'Step size', text: 'Change k to change the stepping stride.' },
    { name: 'Start point', text: 'Start from a different offset if the first multiple is not k.' },
  ],
  patterns: [
    { name: 'Set lookup', text: 'Put the values in a set and stop at the first multiple not in it.' },
    { name: 'Edge case', text: 'The answer can be larger than every value in nums.' },
  ],
};
