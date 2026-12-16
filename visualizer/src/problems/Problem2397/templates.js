// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-rows-covered-by-columns",
  title: "Maximum Rows Covered by Columns",
  similarProblems: [
    { number: 78, title: "Subsets", relation: "similar_to", pattern: "enumerate every subset of items" },
    { number: 1239, title: "Maximum Length of a Concatenated String with Unique Characters", relation: "similar_to", pattern: "bitmask for covered letters" },
  ],
  code: python,
  commonChanges: [
    { name: "Exactly k", text: "Only keep masks with exactly k bits chosen." },
    { name: "Pruning", text: "Skip masks with fewer than k bits among useful columns." },
  ],
  patterns: [
    { name: "Row mask", text: "Each row is a mask of its 1 columns." },
    { name: "Covered test", text: "A row is covered when its mask is a subset of the chosen mask." },
  ],
};
