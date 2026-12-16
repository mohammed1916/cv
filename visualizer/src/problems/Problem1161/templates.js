// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'level-order sums' },
  { number: 515, title: 'Find Largest Value in Each Tree Row', relation: 'similar_to', pattern: 'level-order sums' },
  { number: 637, title: 'Average of Levels in Binary Tree', relation: 'similar_to', pattern: 'level-order sums' },
];

export const template = {
  category: 'Tree',
  pattern: 'Level-order sums',
  templateName: 'level-order-sum',
  title: 'Maximum Level Sum of a Binary Tree',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Level statistic', text: 'Replace the sum with max, average or count.' },
    { name: 'Tie rule', text: 'Use greater-or-equal to prefer a deeper level.' },
  ],
  patterns: [
    { name: 'Queue per level', text: 'Process exactly the nodes currently in the queue.' },
    { name: 'Running best', text: 'Keep the best sum and its level while scanning.' },
  ],
};
