// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 96, title: "Unique Binary Search Trees", relation: "similar_to", pattern: "count the same shapes instead of building them" },
  { number: 241, title: "Different Ways to Add Parentheses", relation: "similar_to", pattern: "split at each point and combine both sides" },
  { number: 894, title: "All Possible Full Binary Trees", relation: "similar_to", pattern: "build every tree shape from smaller ones" },
];

export const template = {
  category: "Recursion on ranges",
  pattern: "Root choice over a value range",
  templateName: "range-root-trees",
  title: "Unique Binary Search Trees II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count only", text: "Return a number and multiply the left and right counts." },
    { name: "Shape rule", text: "Change the child-count rule to restrict which shapes are produced." },
  ],
  patterns: [
    { name: "Split by root", text: "Each value in the range is the root once." },
    { name: "Cartesian product", text: "Pair every left subtree with every right subtree." },
  ],
};
