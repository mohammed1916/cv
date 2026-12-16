// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Sorted permutation with skip",
  templateName: "permute-unique",
  title: "Permutations II",
  similarProblems: [
    { number: 46, title: "Permutations", relation: 'similar_to', pattern: "sorted permutation with skip" },
    { number: 90, title: "Subsets II", relation: 'similar_to', pattern: "sorted permutation with skip" },
    { number: 40, title: "Combination Sum II", relation: 'similar_to', pattern: "sorted permutation with skip" },
  ],
  code: python,
  commonChanges: [
    { name: "Distinct values", text: "Without repeats the skip rule is not needed." },
    { name: "Swapping style", text: "Swap into position instead of keeping a used array." },
  ],
  patterns: [
    { name: "Sort first", text: "Equal values must be neighbours for the skip rule to work." },
    { name: "Skip rule", text: "Skip a value if its equal twin before it is unused." },
  ],
};
