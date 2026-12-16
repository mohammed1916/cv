// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 112, title: "Path Sum", relation: "similar_to", pattern: "carry a running total to the leaf" },
  { number: 113, title: "Path Sum II", relation: "similar_to", pattern: "collect each finished path" },
  { number: 257, title: "Binary Tree Paths", relation: "similar_to", pattern: "list every root-to-leaf path" },
];

export const template = {
  category: "Tree recursion",
  pattern: "Carry a running value down",
  templateName: "path-number-sum",
  title: "Sum Root to Leaf Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Return or accumulate", text: "Return the sum from each child, or add into a global total." },
    { name: "Base", text: "Change the digit base or the leaf test for a different number rule." },
  ],
  patterns: [
    { name: "Shift and add", text: "Multiply the carried value by ten and add the new digit." },
    { name: "Leaf check", text: "Only nodes with no children close a number." },
  ],
};
