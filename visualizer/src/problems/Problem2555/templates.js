// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template computes the best covered count for every window with prefix counts, then combines two windows that do not overlap.
import { python } from './algorithm';

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'a window over positions' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window counted over positions' },
];

export const template = {
  category: 'Sliding window and prefix',
  pattern: 'Best window ending at each position',
  templateName: 'best-window-two-segments',
  title: 'Maximize prize covered by two segments',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three segments', text: 'Keep a best value for each count of segments.' },
    { name: 'Other length', text: 'Change the segment length.' },
    { name: 'Return segments', text: 'Store the chosen start points.' },
  ],
  patterns: [
    { name: 'Best so far', text: 'The best window ending before each point is kept.' },
    { name: 'Combine two', text: 'The second segment adds the best first segment before it.' },
    { name: 'Linear', text: 'Each position is handled once.' },
  ],
};
