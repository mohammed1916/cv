// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Try all orderings",
  templateName: "problem949-try-all-orderings",
  title: "Largest Time for Given Digits",
  similarProblems: [
    { number: 46, title: "Permutations", relation: 'similar_to', pattern: "all orderings of a small list" },
    { number: 681, title: "Next Closest Time", relation: 'similar_to', pattern: "valid times from fixed digits" },
  ],
  code: python,
  commonChanges: [
    { name: "Validity", text: "Change the hour and minute limits to fit another clock format." },
    { name: "Goal", text: "Keep the earliest instead of the latest valid time." },
  ],
  patterns: [
    { name: "Enumerate", text: "With four digits there are only 24 orderings, so brute force is enough." },
    { name: "Validate then compare", text: "Reject orderings with a bad hour or minute and keep the best." },
  ],
};
