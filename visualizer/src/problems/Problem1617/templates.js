// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Subset enumeration with a diameter check.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Subset enumeration with a diameter check',
  templateName: 'count-subtrees-with-max-distance-between-cities',
  title: 'Count Subtrees With Max Distance Between Cities',
  similarProblems: [
    { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'longest path of a tree' },
    { number: 78, title: 'Subsets', relation: 'general_pattern', pattern: 'enumerate every subset with a bitmask' },
    { number: 543, title: 'Diameter of Binary Tree', relation: 'general_pattern', pattern: 'longest path through a node' },
  ],
  code: python,
  commonChanges: [
    { name: 'Larger n', text: 'Switch to a tree DP over subtrees once the subset count is too large.' },
    { name: 'Edge weights', text: 'Use weighted distances in the all-pairs table.' },
    { name: 'Connectivity test', text: 'Use union-find or a flood fill to check a subset is one tree.' },
  ],
  patterns: [
    { name: 'Distance table', text: 'Precompute all pairwise distances once with shortest paths.' },
    { name: 'Check connectivity', text: 'A subset counts only if it forms a connected subtree.' },
    { name: 'Max distance', text: 'The diameter of a subset is the largest distance between two of its members.' },
  ],
};
