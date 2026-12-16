// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: two-string table.
import { python } from './algorithm'

const SIMILAR = [
  { number: 583, title: "Delete Operation for Two Strings", relation: 'similar_to', pattern: "same two-string table idea" },
  { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "same two-string table idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Two-string table",
  templateName: "edit-cost-table",
  title: "Minimum ASCII Delete Sum for Two Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost weights", text: "Change what a deletion costs, such as 1 per character or its code value." },
    { name: "Operations allowed", text: "Add insert or replace moves to get the edit distance form." },
  ],
  patterns: [
    { name: "Prefix table", text: "Cell (i, j) answers the question for the first i and first j characters." },
    { name: "Match or delete", text: "Equal characters carry the diagonal; otherwise take the cheaper deletion." },
  ],
};
