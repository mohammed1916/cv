// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 95, title: "Unique Binary Search Trees II", relation: "similar_to", pattern: "list the trees instead of counting them" },
  { number: 22, title: "Generate Parentheses", relation: "similar_to", pattern: "another Catalan-counted structure" },
  { number: 894, title: "All Possible Full Binary Trees", relation: "similar_to", pattern: "combine smaller subtrees" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Catalan counting",
  templateName: "catalan-dp",
  title: "Unique Binary Search Trees",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different shape rule", text: "Change which child sizes are allowed in the inner sum." },
    { name: "Closed form", text: "The result equals the Catalan number for n." },
  ],
  patterns: [
    { name: "Root splits the range", text: "Left size plus right size is size minus one." },
    { name: "Table of smaller sizes", text: "Each count uses only counts for smaller sizes." },
  ],
};
