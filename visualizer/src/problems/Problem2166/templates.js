// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Maintain a bit row that supports set, clear, flip all and counting ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 705, title: "Design HashSet", relation: 'similar_to', pattern: "design a data structure" },
  { number: 1352, title: "Product of the Last K Numbers", relation: 'similar_to', pattern: "design with lazy state" },
  { number: 380, title: "Insert Delete GetRandom O(1)", relation: 'similar_to', pattern: "design with constant time operations" },
];

export const template = {
  category: "Design",
  pattern: "Lazy flip flag",
  templateName: "lazy-flip-flag",
  title: "Design Bitset",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Range flip", text: "Add a lazy tag per range." },
    { name: "Count zeros", text: "Return size minus the count of ones." },
  ],
  patterns: [
    { name: "Lazy flag", text: "Defer an expensive update by remembering it." },
    { name: "Running count", text: "Keep the number of ones up to date." },
  ],
};
