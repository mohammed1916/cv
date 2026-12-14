// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a three-value comparison: the root equals the sum of its two children.
import { python } from './algorithm';

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'a recursive check of each node' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'a value combined from both children' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'a value combined from child results' },
];

export const template = {
  category: 'Tree',
  pattern: 'Sum check on the root and children',
  templateName: 'tree-sum-check',
  title: 'Root equals sum of children',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Deeper trees', text: 'Check the sum rule across a whole tree.' },
    { name: 'Count nodes', text: 'Count how many nodes obey the rule.' },
    { name: 'Other operator', text: 'Change the rule to a product or a difference.' },
  ],
  patterns: [
    { name: 'Compare three values', text: 'The root value must equal the sum of its two child values.' },
    { name: 'Constant work', text: 'The check only reads three nodes.' },
    { name: 'Return the result', text: 'A boolean is returned from the three values.' },
  ],
};
