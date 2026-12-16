import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Tree DP",
  pattern: "Tree DP with a distance gap",
  templateName: "subtree-inversion-sum-ii",
  title: "Subtree Inversion Sum II",
  similarProblems: [
    { number: 337, title: "House Robber III", relation: "similar_to", pattern: "tree DP that restricts nearby choices" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "combine child results in a tree" },
  ],
  code: python,
  commonChanges: [
    { name: "Gap of one", text: "With k = 1 the rule is no two adjacent inversions, as in the house robber on a tree." },
    { name: "Count inversions", text: "Track the number of inversions as an extra dimension if capped." },
    { name: "Different sign rule", text: "Change what an inversion does to the subtree values." },
  ],
  patterns: [
    { name: "Distance since the last inversion", text: "The state carries how far a node is from the nearest inverted ancestor, capped at k." },
    { name: "Sign flips below", text: "Inside an inverted subtree every value is negated, which flips the best choices." },
  ],
};
