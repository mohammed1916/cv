// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-dimensional knapsack',
  templateName: "maximum-weight-in-two-bags",
  title: "Maximum Weight in Two Bags",
  similarProblems: [
    { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: 'knapsack table with two capacities' },
    { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'reachable sums as a boolean table' },
    { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'count or reach sums item by item' },
  ],
  code: python,
  commonChanges: [
    { name: 'Three bags', text: 'Add a third capacity axis, or use a reachable-set of load tuples, at the cost of a larger table.' },
    { name: 'Value instead of fit', text: 'Store the best total in each cell instead of a yes or no flag when items carry values.' },
  ],
  patterns: [
    { name: 'Iterate capacities downward', text: 'Update from large loads to small so one item is not placed twice.' },
    { name: 'Edge case', text: 'An item too heavy for both bags changes nothing, and the answer can be zero.' },
  ],
};
