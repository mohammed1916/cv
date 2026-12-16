// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Test candidate values",
  templateName: "problem1007-test-candidate-values",
  title: "Minimum Domino Rotations For Equal Row",
  similarProblems: [
    { number: 169, title: "Majority Element", relation: 'similar_to', pattern: "candidate values" },
    { number: 1128, title: "Number of Equivalent Domino Pairs", relation: 'similar_to', pattern: "pair-based counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Candidates", text: "Only the two values on the first domino can fill a row." },
    { name: "Both directions", text: "Test the top row and then the bottom row for each candidate." },
  ],
  patterns: [
    { name: "Try each candidate", text: "Count rotations for both rows." },
    { name: "Impossible case", text: "If a domino lacks the candidate, drop that value." },
  ],
};
