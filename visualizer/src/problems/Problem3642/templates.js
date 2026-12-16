// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Count then filter',
  templateName: 'approach-count-then-filter',
  title: 'Find Books with Polarized Opinions',
  similarProblems: [
    { number: 1907, title: 'Count Salary Categories', relation: 'similar_to', pattern: 'bucket rows' },
    { number: 1211, title: 'Queries Quality and Percentage', relation: 'similar_to', pattern: 'conditional counts' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Thresholds', text: 'Change the rating bands.' },
    { name: 'Minimum reviews', text: 'Change the minimum review count.' },
    { name: 'Ratio', text: 'Use a ratio instead of a count.' },
  ],
  patterns: [],
};
