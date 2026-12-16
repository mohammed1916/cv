// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Greedy with three states",
  templateName: "problem968-greedy-with-three-states",
  title: "Binary Tree Cameras",
  similarProblems: [
    { number: 337, title: "House Robber III", relation: 'similar_to', pattern: "tree DP with chosen and skipped states" },
    { number: 979, title: "Distribute Coins in Binary Tree", relation: 'similar_to', pattern: "post-order tally" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: 'similar_to', pattern: "post-order state from children" },
  ],
  code: python,
  commonChanges: [
    { name: "State meaning", text: "Each node is either not covered, covered or holding a camera." },
    { name: "Place rule", text: "Put a camera at the parent of any uncovered child." },
  ],
  patterns: [
    { name: "Post-order", text: "Decide a node only after both children are decided." },
    { name: "Root check", text: "If the root is uncovered at the end, add one more camera." },
  ],
};
