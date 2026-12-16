// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Subtree sums in post-order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 508, title: 'Most Frequent Subtree Sum', relation: 'similar_to', pattern: 'computes every subtree sum' },
  { number: 563, title: 'Binary Tree Tilt', relation: 'similar_to', pattern: 'uses subtree sums at each node' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combines child results post-order' },
];

export const template = {
  category: 'Tree DFS',
  pattern: 'Subtree sums in post-order',
  templateName: 'subtree-sums-half-total',
  title: 'Equal Tree Partition',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Unequal split', text: 'Look for a target other than half of the total.' },
    { name: 'Count cuts', text: 'Count the edges whose subtree sum matches.' },
  ],
  patterns: [
    { name: 'Post-order sum', text: 'A subtree sum needs the sums of both children first.' },
    { name: 'Half the total', text: 'A cut works when one side has exactly half.' },
  ],
};
