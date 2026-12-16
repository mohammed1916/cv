// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Alternate by depth",
  templateName: "problem1111-alternate-by-depth",
  title: "Maximum nesting depth of two valid parentheses strings",
  similarProblems: [
    { number: 1021, title: "Remove Outermost Parentheses", relation: 'similar_to', pattern: "track depth" },
    { number: 1249, title: "Minimum Remove to Make Valid Parentheses", relation: 'similar_to', pattern: "scan brackets with a counter" },
  ],
  code: python,
  commonChanges: [
    { name: "Depth parity", text: "Use depth modulo two to choose a group." },
    { name: "Depth bound", text: "The answer depth is about half the maximum." },
  ],
  patterns: [
    { name: "Depth counter", text: "Increase on open, decrease on close." },
    { name: "Split by parity", text: "Even depth to one group, odd to the other." },
  ],
};
