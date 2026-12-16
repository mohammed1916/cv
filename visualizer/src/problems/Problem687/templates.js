// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Arms joined at a node.
import { python } from './algorithm';

const SIMILAR = [
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'joins the two child arms at each node' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'combines two child results into one path' },
  { number: 563, title: 'Binary Tree Tilt', relation: 'similar_to', pattern: 'uses child results to compute a node value' },
];

export const template = {
  category: 'Tree DFS',
  pattern: 'Arms joined at a node',
  templateName: 'arms-joined-at-node',
  title: 'Longest Univalue Path',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count nodes', text: 'Count nodes instead of edges.' },
    { name: 'Other rule', text: 'Replace equal values with another connection rule.' },
  ],
  patterns: [
    { name: 'Return one arm', text: 'A node returns only one downward arm to its parent.' },
    { name: 'Update with both', text: 'The best path may use both arms at the node.' },
  ],
};
