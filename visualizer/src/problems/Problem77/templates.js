// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Increasing choice",
  templateName: "choose-k-increasing",
  title: "Combinations",
  similarProblems: [
    { number: 78, title: "Subsets", relation: 'similar_to', pattern: "increasing choice" },
    { number: 39, title: "Combination Sum", relation: 'similar_to', pattern: "increasing choice" },
    { number: 46, title: "Permutations", relation: 'similar_to', pattern: "increasing choice" },
  ],
  code: python,
  commonChanges: [
    { name: "Sum target", text: "Add a running sum and stop at the target." },
    { name: "Pruning", text: "Skip start values that leave too few numbers to finish." },
  ],
  patterns: [
    { name: "Increasing order", text: "Only pick larger numbers so each set appears once." },
    { name: "Depth limit", text: "Record the path when its length reaches k." },
  ],
};
