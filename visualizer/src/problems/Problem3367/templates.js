// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sorted edges and tree dynamic programming",
  templateName: "maximize-sum-of-weights-after-edge-removals",
  title: "Maximize Sum of Weights after Edge Removals",
  similarProblems: [
    { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'choose per node with and without the parent edge' },
    { number: 968, title: 'Binary Tree Cameras', relation: 'similar_to', pattern: 'tree DP with a state per node' },
  ],
  code: python,
  commonChanges: [
    { name: 'Degree limit', text: 'If each node may keep a different number of edges, the number of children chosen per node changes.' },
    { name: 'Negative weights', text: 'Negative child gains are never taken, so clamp the gain list at zero before sorting.' },
    { name: 'Root choice', text: 'Any root works, because both totals are read back to the root.' },
  ],
  patterns: [
    { name: "Sorted edges and tree dynamic programming", text: "Sort edges by weight, keep the largest that fit the degree limit, and combine the results over subtrees." },
  ],
};
