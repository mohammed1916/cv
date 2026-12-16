// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1005, title: "Maximize Sum Of Array After K Negations", relation: 'similar_to', pattern: "greedy with a heap" },
  { number: 1962, title: "Remove Stones to Minimize the Total", relation: 'similar_to', pattern: "heap-driven reduction" },
  { number: 1801, title: "Number of Orders in the Backlog", relation: 'similar_to', pattern: "heap of values" },
];

export const template = {
  category: "Heap",
  pattern: "Always raise the smallest value",
  templateName: "maximum-product-after-k-increments",
  title: "Maximum Product After K Increments",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Take the product modulo a prime for large inputs." },
    { name: "Sum goal", text: "For a sum goal, any increment order gives the same result." },
  ],
  patterns: [
    { name: "Balance", text: "Raising the smallest value gives the largest product gain." },
    { name: "Heap or sort", text: "A min-heap keeps the smallest value ready each step." },
  ],
};
