// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Window of k ones around the median',
  templateName: 'problem1703-main',
  title: 'Minimum Adjacent Swaps for K Consecutive Ones',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Slide a window over the positions of the ones and move them toward the middle one, costing the distance from it.' },
  ],
  patterns: [
    { name: 'Window of k ones around the median', text: 'Slide a window over the positions of the ones and move them toward the middle one, costing the distance from it.' },
  ],
};
