// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1710, title: 'Maximum Units on a Truck', relation: 'similar_to', pattern: 'take the best items first after sorting' },
  { number: 561, title: 'Array Partition', relation: 'general_pattern', pattern: 'sort first so greedy choices are safe' },
];

export const template = {
  category: "Greedy",
  pattern: "Sort descending then count",
  templateName: "rearrange-array-to-maximize-prefix-score",
  title: "Rearrange Array to Maximize Prefix Score",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Skip zero', text: 'Treat a zero prefix differently if zero should still count as positive.' },
    { name: 'Count negatives', text: 'A different score would count the prefixes whose running sum stays below zero instead.' },
  ],
  patterns: [
    { name: 'Largest first', text: 'Sort descending so the running sum stays positive for as long as possible.' },
    { name: 'Stop at nonpositive', text: 'Once the running sum is not above zero, later prefixes never count.' },
  ],
};
