import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-possible-maximum-waiting-time",
  title: "Minimum Possible Maximum Waiting Time",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Possible Maximum Waiting Time", text: "Cars take turns, in order, choosing one of two fuel dispensers with enough fuel; a car then waits for its dispenser, and the next car may choose once it starts. First serve as many cars as possible, then among those plans minimise the longest wait; return -1 if the first car cannot be served." }],
};
