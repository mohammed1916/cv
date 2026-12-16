// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Sort by a vector of counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "sort with a multi-part key" },
  { number: 937, title: "Reorder Data in Log Files", relation: "similar_to", pattern: "compare by several fields" },
  { number: 692, title: "Top K Frequent Words", relation: "similar_to", pattern: "frequency first, then alphabetical" },
];

export const template = {
  category: "Custom Sorting",
  pattern: "Sort by a vector of counts",
  templateName: "sort-by-a-vector-of-counts",
  title: "Rank Teams by Votes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Weights", text: "Give later places smaller weight and use a score instead." },
    { name: "Tie rule", text: "Change the final tie-break." },
  ],
  patterns: [
    { name: "Count matrix", text: "Per-position counts make the comparison direct." },
    { name: "Lexicographic compare", text: "Compare the first difference in the count lists." },
  ],
};
