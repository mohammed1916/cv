import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 2242, title: 'Maximum Score of a Node Sequence', relation: 'similar_to', pattern: 'keep only the best few neighbours of each node' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'general_pattern', pattern: 'pick the largest k values from a list' },
];

export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "maximum-star-sum-of-a-graph",
  title: "Maximum Star Sum of a Graph",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Include the center only', text: 'If no neighbours may be used, the answer is just the largest node value.' },
    { name: 'Limit changes', text: 'A smaller k means fewer neighbours are summed; k = 0 returns the best single node.' },
  ],
  patterns: [
    { name: 'Keep positives only', text: 'Sort each node neighbours by value and add only positive ones, at most k.' },
    { name: 'Single node', text: 'A star can be just the center, so the answer is at least the best value.' },
  ],
};
