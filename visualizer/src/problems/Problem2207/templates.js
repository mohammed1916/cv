// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 115, title: "Distinct Subsequences", relation: 'similar_to', pattern: "count subsequence matches" },
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "match a pattern in order" },
  { number: 1055, title: "Shortest Way to Form String", relation: 'similar_to', pattern: "greedy matching of a pattern" },
];

export const template = {
  category: "Greedy",
  pattern: "Count subsequences with one insertion",
  templateName: "maximize-number-of-subsequences-in-a-string",
  title: "Maximize Number of Subsequences in a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Equal letters", text: "If both pattern letters match, the count is c choose 2 plus c." },
    { name: "Longer pattern", text: "Longer patterns need a table instead of two counters." },
  ],
  patterns: [
    { name: "Front or back", text: "Insert the first letter at the front or the second at the back." },
    { name: "One pass counts", text: "Track the first-letter count and add it when the second letter appears." },
  ],
};
