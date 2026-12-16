// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two Pointers",
  pattern: "Pattern walk",
  templateName: "problem1023-pattern-walk",
  title: "Camelcase Matching",
  similarProblems: [
    { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "walk a pattern through a string" },
    { number: 524, title: "Longest Word in Dictionary through Deleting", relation: 'similar_to', pattern: "match by deletion" },
  ],
  code: python,
  commonChanges: [
    { name: "Uppercase rule", text: "An uppercase letter must match the next pattern letter." },
    { name: "Done", text: "All pattern letters must be consumed at the end." },
  ],
  patterns: [
    { name: "Advance on match", text: "Move the pattern pointer only when the letters match." },
    { name: "Reject extra capitals", text: "A capital letter that does not match fails the query." },
  ],
};
