import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Set of reachable XOR values per cell",
  templateName: "grid-reachable-values",
  title: "Minimum XOR path in a grid",
  similarProblems: [
    { number: 64, title: "Minimum Path Sum", relation: "similar_to", pattern: "grid paths moving right or down" },
    { number: 980, title: "Unique Paths III", relation: "similar_to", pattern: "enumerate paths in a grid" },
    { number: 1594, title: "Maximum Non Negative Product in a Matrix", relation: "similar_to", pattern: "grid path where a local choice does not decide the final value" },
  ],
  code: python,
  commonChanges: [
    { name: "Maximise the XOR", text: "Take the largest value in the last cell set." },
    { name: "Bitmask by value range", text: "With small values, replace each set by a Boolean array indexed by XOR value." },
    { name: "Add diagonal moves", text: "Include the diagonal neighbour when merging reachable sets." },
  ],
  patterns: [
    { name: "Keep every XOR", text: "A smaller partial XOR does not give a smaller final one, so keep the whole set." },
    { name: "Merge from top and left", text: "Each cell uses the union of sets from the cell above and the cell to the left." },
  ],
};
