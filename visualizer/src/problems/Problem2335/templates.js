// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills the cups by taking the two largest remaining amounts each second, then waits for the rest when one tap is empty.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1578, title: 'Minimum Time to Make Rope Colorful', relation: 'similar_to', pattern: 'a greedy choice of which item to act on first' },
  { number: 2208, title: 'Minimum Operations to Halve Array Sum', relation: 'similar_to', pattern: 'a heap that gives the largest item each step' },
  { number: 2870, title: 'Minimum Number of Operations to Make Array Empty', relation: 'similar_to', pattern: 'a greedy count over groups of values' },
];

export const template = {
  category: 'Greedy simulation',
  pattern: 'Largest two each second',
  templateName: 'largest-two-each-step',
  title: 'Fill cups with three water taps',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other taps', text: 'Change the number of taps.' },
    { name: 'Time per unit', text: 'Scale the time for each unit.' },
    { name: 'Single tap', text: 'Fill one tap at a time.' },
  ],
  patterns: [
    { name: 'Two at once', text: 'Each second two taps fill at the same time.' },
    { name: 'Largest first', text: 'Serving the largest remaining amounts is optimal.' },
    { name: 'Formula per case', text: 'The answer is the ceiling of the total over two, or the largest amount.' },
  ],
};
