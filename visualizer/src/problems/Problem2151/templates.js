// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the largest group of people who can all be truthful without contradicting any other truthful person.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: "Subsets", relation: 'similar_to', pattern: "enumerate every subset" },
  { number: 90, title: "Subsets II", relation: 'similar_to', pattern: "subsets with a rule" },
  { number: 784, title: "Letter Case Permutation", relation: 'similar_to', pattern: "choice per position" },
];

export const template = {
  category: "Backtracking",
  pattern: "Subset enumeration",
  templateName: "subset-consistency",
  title: "Maximum Good People Based on Statements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More people", text: "Prune early when a conflict appears." },
    { name: "Count groups", text: "Count the valid subsets instead." },
  ],
  patterns: [
    { name: "Bitmask over people", text: "Each bit marks a truth-teller." },
    { name: "Check statements", text: "Verify each chosen person's statements against the mask." },
  ],
};
