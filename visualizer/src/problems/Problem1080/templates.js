// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Pass the sum down",
  templateName: "problem1080-pass-the-sum-down",
  title: "Insufficient nodes in root to leaf paths",
  similarProblems: [
    { number: 112, title: "Path Sum", relation: 'similar_to', pattern: "track the running sum from the root" },
    { number: 1325, title: "Delete Leaves With a Given Value", relation: 'similar_to', pattern: "prune on the way back up" },
  ],
  code: python,
  commonChanges: [
    { name: "Limit", text: "Change the condition on the final sum for other pruning rules." },
    { name: "Prune", text: "Delete a node after both children are gone." },
  ],
  patterns: [
    { name: "Pre-order sum", text: "Carry the sum on the way down." },
    { name: "Post-order prune", text: "Decide on removal when returning from children." },
  ],
};
