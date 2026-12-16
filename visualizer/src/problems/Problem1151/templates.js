// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'fixed-width window max' },
  { number: 485, title: 'Max Consecutive Ones', relation: 'similar_to', pattern: 'fixed-width window max' },
  { number: 2134, title: 'Minimum Swaps to Group All 1\'s Together II', relation: 'similar_to', pattern: 'fixed-width window max' },
];

export const template = {
  category: 'Sliding Window',
  pattern: 'Fixed-width window max',
  templateName: 'fixed-window-max-ones',
  title: 'Minimum Swaps to Group All 1\'s Together',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Circular', text: 'Treat the array as circular by doubling it for the circular version.' },
    { name: 'Window size', text: 'The width equals the total count of ones.' },
  ],
  patterns: [
    { name: 'Fixed-width window', text: 'Add the new right element, drop the left one.' },
    { name: 'Complement counting', text: 'Zeros inside the window are the swaps needed.' },
  ],
};
