import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Halving recursion with memo",
  templateName: "approach-memoised-recursion-over-halves",
  title: "Minimum Cost to Partition a Binary String",
  similarProblems: [
    { number: 427, title: "Construct Quad Tree", relation: "similar_to", pattern: "recursively split a grid or string into equal parts" },
    { number: 95, title: "Unique Binary Search Trees II", relation: "similar_to", pattern: "combine results from two parts" },
    { number: 1130, title: "Minimum Cost Tree From Leaf Values", relation: "similar_to", pattern: "minimum over cost of keeping versus splitting" },
  ],
  code: python,
  commonChanges: [
    { name: "Split into thirds", text: "Replace the halving with another divisor and sum the parts." },
    { name: "Cost of a piece", text: "Change the flat and encoded costs to the statement formulas." },
    { name: "Odd lengths", text: "If odd lengths could split unevenly, try every split point." },
  ],
  patterns: [
    { name: "Keep or split", text: "For each piece, take the cheaper of paying for it whole or paying for its two halves." },
    { name: "Memoise", text: "The same piece is revisited, so cache by start and length." },
  ],
};
