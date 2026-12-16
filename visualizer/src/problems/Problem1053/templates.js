// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Scan from the right",
  templateName: "problem1053-scan-from-the-right",
  title: "Previous permutation with one swap",
  similarProblems: [
    { number: 31, title: "Next Permutation", relation: 'similar_to', pattern: "find the pivot from the right" },
    { number: 556, title: "Next Greater Element III", relation: 'similar_to', pattern: "rearrange digits using a right scan" },
  ],
  code: python,
  commonChanges: [
    { name: "Direction", text: "Next permutation looks for a smaller value; previous looks for a larger one." },
    { name: "Equal values", text: "Pick the leftmost among equal candidates to keep the result largest." },
  ],
  patterns: [
    { name: "Right-to-left scan", text: "The first descent from the right gives the pivot." },
    { name: "One swap", text: "The swap partner is the largest value below the pivot on its right." },
  ],
};
