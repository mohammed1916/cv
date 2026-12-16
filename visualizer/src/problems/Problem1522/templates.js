// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two longest child depths.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Two longest child depths',
  templateName: 'approach-dfs-returning-depth',
  title: 'Diameter of N-Ary Tree',
  similarProblems: [
    { number: 543, title: 'Diameter of Binary Tree', relation: 'variation_of', pattern: 'longest path through each node from the two deepest sides' },
    { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'longest path in an undirected tree' },
    { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'general_pattern', pattern: 'combine two best child branches at every node' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Weighted edges', text: 'Add edge weights to the depth values instead of one per edge.' },
    { name: 'Two-pass search', text: 'Run a search from any node, then again from the farthest node found.' },
    { name: 'Count nodes not edges', text: 'Add one to the final edge count to report nodes.' },
  ],
  patterns: [
    { name: 'Top two depths', text: 'At each node, keep the largest and second-largest child depths.' },
    { name: 'Update the global best', text: 'The longest path through a node is its top two depths added together.' },
    { name: 'Return one branch', text: 'Return only the larger depth plus one to the parent, since a path cannot fork upwards.' },
  ],
};
