import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "count-the-number-of-computer-unlocking-permutations",
  title: "Count the Number of Computer Unlocking Permutations",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count the Number of Computer Unlocking Permutations", text: "Computer 0 can unlock everything only if it has the strictly smallest complexity, and then every order starting at 0 works." }],
};
