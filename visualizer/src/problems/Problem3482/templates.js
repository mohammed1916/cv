// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Walk the hierarchy',
  templateName: 'approach-walk-the-hierarchy',
  title: 'Analyze Organization Hierarchy',
  similarProblems: [
    { number: 1270, title: 'All People Report to the Given Manager', relation: 'similar_to', pattern: 'walk the reporting chain' },
    { number: 570, title: 'Managers with at Least 5 Direct Reports', relation: 'similar_to', pattern: 'group employees by manager' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Depth limit', text: 'Stop the recursive query at a chosen level.' },
    { name: 'Direct reports only', text: 'Count only direct reports by dropping the recursion.' },
    { name: 'Budget rule', text: 'Sum salaries over the subtree for the budget column.' },
  ],
  patterns: [],
};
