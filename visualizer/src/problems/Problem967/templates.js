// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Grow digits one at a time",
  templateName: "problem967-grow-digits-one-at-a-time",
  title: "Numbers With Same Consecutive Differences",
  similarProblems: [
    { number: 17, title: "Letter Combinations of a Phone Number", relation: 'similar_to', pattern: "build strings one position at a time" },
    { number: 22, title: "Generate Parentheses", relation: 'similar_to', pattern: "extend a partial answer under a rule" },
  ],
  code: python,
  commonChanges: [
    { name: "Difference rule", text: "Change which next digits are allowed after the last digit." },
    { name: "Leading digit", text: "Handle a leading zero as a special case." },
  ],
  patterns: [
    { name: "Extend and filter", text: "Add one allowed digit at a time to each partial number." },
    { name: "Layer by length", text: "All numbers of length d come from numbers of length d - 1." },
  ],
};
