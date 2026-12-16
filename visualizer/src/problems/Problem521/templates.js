// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String logic",
  pattern: "Compare strings, then lengths",
  templateName: "compare-strings-then-lengths",
  title: "Longest Uncommon Subsequence I",
  similarProblems: [
    { number: 522, title: "Longest Uncommon Subsequence II", relation: 'similar_to', pattern: "compare strings, then lengths" },
    { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "compare strings, then lengths" },
  ],
  code: python,
  commonChanges: [
    { name: "More strings", text: "With many strings, test each against all others." },
    { name: "Equality test", text: "Equal strings share all subsequences, so there is no answer." },
  ],
  patterns: [
    { name: "Longer wins", text: "A whole longer string cannot be a subsequence of a shorter one." },
    { name: "Same length", text: "Different strings of equal length are each uncommon." },
  ],
};
