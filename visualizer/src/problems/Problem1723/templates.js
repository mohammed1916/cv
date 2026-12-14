// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Backtracking with pruning',
  templateName: 'problem1723-main',
  title: 'Find Minimum Time to Finish All Jobs',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Assign each job to a worker, pruning branches that cannot beat the best peak found so far.' },
  ],
  patterns: [
    { name: 'Backtracking with pruning', text: 'Assign each job to a worker, pruning branches that cannot beat the best peak found so far.' },
  ],
};
