// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Walk the reporting tree.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'similar_to', pattern: 'walks a manager tree from the head' },
  { number: 559, title: 'Maximum Depth of N-ary Tree', relation: 'similar_to', pattern: 'walks an N-ary tree' },
  { number: 429, title: 'N-ary Tree Level Order Traversal', relation: 'similar_to', pattern: 'visits the children of each node' },
];

export const template = {
  category: 'Tree traversal',
  pattern: 'Walk the reporting tree',
  templateName: 'sum-over-reporting-tree',
  title: 'Employee Importance',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Breadth first', text: 'Use a queue instead of recursion.' },
    { name: 'Other sum', text: 'Sum a different field or count the people instead.' },
  ],
  patterns: [
    { name: 'Map by id', text: 'Look employees up by id so each visit takes constant time.' },
    { name: 'Add on visit', text: 'Add the importance when a node is first reached.' },
  ],
};
