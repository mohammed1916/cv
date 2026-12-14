import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-addition-to-make-integer-beautiful",
  title: "Minimum Addition to Make Integer Beautiful",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Addition to Make Integer Beautiful", text: "Round n up to the next multiple of a power of ten; the cheapest way to lower the digit sum is to clear the trailing digits." }],
};
