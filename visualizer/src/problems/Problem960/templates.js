// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Longest chain over columns",
  templateName: "problem960-longest-chain-over-columns",
  title: "Delete Columns to Make Sorted III",
  similarProblems: [
    { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "longest chain with an order test" },
    { number: 944, title: "Delete Columns to Make Sorted", relation: 'similar_to', pattern: "check column order" },
    { number: 955, title: "Delete Columns to Make Sorted II", relation: 'similar_to', pattern: "column order with ties" },
  ],
  code: python,
  commonChanges: [
    { name: "Compatibility", text: "A column can follow another only if every row keeps its order." },
    { name: "Answer", text: "Delete the number of columns not in the best chain." },
  ],
  patterns: [
    { name: "Longest chain DP", text: "dp[j] is the longest kept chain ending at column j." },
    { name: "Row-wise test", text: "Two columns are compatible when all rows read in order." },
  ],
};
