// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk that multiplies child orders and interleaves them with binomial counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 834, title: 'Sum of Distances in Tree', relation: 'similar_to', pattern: 'a two-direction walk over a tree' },
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'a tree walk over leaves' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'a tree walk that combines child results' },
];

export const template = {
  category: 'Tree',
  pattern: 'Counting orders of building a tree',
  templateName: 'tree-order-count',
  title: 'Count ways to build rooms in an ant colony',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of orders', text: 'Return the number of orders with a modulo.' },
    { name: 'Other tree shape', text: 'Apply the same count to a general tree.' },
    { name: 'Small inputs', text: 'Use a direct count for small trees.' },
  ],
  patterns: [
    { name: 'Subtrees multiply', text: 'The orders in each child subtree multiply.' },
    { name: 'Interleave children', text: 'Nodes from different child subtrees can be interleaved in a binomial way.' },
    { name: 'Modulo at each step', text: 'The counts are kept modulo the required value.' },
  ],
};
