import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Group indices by square-free part',
  templateName: 'approach-group-indices-by-square-free-part',
  title: 'Maximum Element-Sum of a Complete Subset of Indices',
  similarProblems: [
    { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "group items by a canonical key and combine each group" },
    { number: 279, title: "Perfect Squares", relation: "similar_to", pattern: "square numbers decide when a product is acceptable" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Different product rule", text: "If the product must be a perfect cube, group by the cube-free part instead of the square-free part." },
    { name: "Count not sum", text: "To count members instead of summing values, add one per index in each group." },
  ],
  patterns: [
    { name: "Square-free key", text: "Divide out every squared prime factor; two indices fit together when their remaining parts are equal." },
    { name: "Group totals", text: "Keep a running sum per key and take the largest at the end; single indices form groups of their own." },
  ],
};
