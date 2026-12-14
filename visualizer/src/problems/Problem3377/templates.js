import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "digit-operations-to-make-two-integers-equal",
  title: "Digit Operations to Make Two Integers Equal",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Digit Operations to Make Two Integers Equal", text: "Dijkstra over numbers where each step changes one digit by one, never lands on a prime, and the cost is the sum of every value visited." }],
};
