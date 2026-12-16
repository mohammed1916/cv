// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Group then enumerate",
  templateName: "problem1258-main",
  title: "Synonymous Sentences",
  similarProblems: [
    {
      "number": 721,
      "title": "Accounts Merge",
      "relation": "similar_to",
      "pattern": "union find groups"
    },
    {
      "number": 990,
      "title": "Satisfiability of Equality Equations",
      "relation": "similar_to",
      "pattern": "union find on pairs"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Order of output", text: "Sort each group so the outputs come out in sorted order." },
    { name: "Single swap", text: "Allow at most one swap per sentence instead of all swaps." },
  ],
  patterns: [
    { name: "Union find", text: "Merge words that are synonyms, directly or through others." },
    { name: "Backtrack over positions", text: "Choose each word from its group and recurse." },
  ],
};
