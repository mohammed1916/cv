import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-values-with-equally-spaced-occurrences-ii",
  title: "Count Values With Equally Spaced Occurrences II",
  similarProblems: [
    { number: 2121, title: "Intervals Between Identical Elements", relation: "similar_to", pattern: "group the indices of each value" },
    { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "compare indices of equal values by their distance" },
  ],
  code: python,
  commonChanges: [
    { name: "At least two hits", text: "Here a value needs three hits. With two hits the single gap is always equal, so lower the limit to 2 to count them." },
    { name: "Equal to a fixed gap", text: "If a given gap is required, compare each consecutive gap to it rather than to the first gap." },
    { name: "Streaming", text: "Keep only the last index and the first gap per value so no full index list is stored." },
  ],
  patterns: [
    { name: "Group indices", text: "Collect the list of indices for each value as the array is scanned." },
    { name: "Constant gap", text: "A value counts only if every consecutive index gap equals the first gap." },
    { name: "Rare values", text: "A value with fewer than three hits is skipped." },
  ],
};
