// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Parent map then subtree walk.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'similar_to', pattern: 'walks a manager tree from a chosen root' },
  { number: 690, title: 'Employee Importance', relation: 'similar_to', pattern: 'adds up a value across a subtree' },
  { number: 797, title: 'All Paths From Source to Target', relation: 'similar_to', pattern: 'walks forward from a starting node' },
];

export const template = {
  category: 'Tree traversal',
  pattern: 'Parent map then subtree walk',
  templateName: 'children-map-subtree-walk',
  title: 'Kill Process',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Breadth first', text: 'Replace the stack with a queue to collect processes level by level.' },
    { name: 'Count only', text: 'Count the descendants instead of listing them.' },
  ],
  patterns: [
    { name: 'Children map', text: 'Group child ids under each parent so a node finds its children at once.' },
    { name: 'Collect on visit', text: 'Add each node to the answer when it is first reached.' },
  ],
};
