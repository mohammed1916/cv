// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Two pass stack.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "stack cancellation" },
  { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: 'similar_to', pattern: "stack that removes groups" },
];

export const template = {
  category: "Stack",
  pattern: "Two pass stack",
  templateName: 'problem1717-main',
  title: "Maximum Score From Removing Substrings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pairs", text: "Change the patterns." },
    { name: "Priority", text: "Process the higher score first." },
  ],
  patterns: [
    { name: "Greedy pair", text: "Take the best value pair first." },
    { name: "Stack removal", text: "Pop when the top forms a pair." },
  ],
};
