// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Row sums.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1480, title: "Running Sum of 1d Array", relation: 'similar_to', pattern: "sum aggregation" },
  { number: 1380, title: "Lucky Numbers in a Matrix", relation: 'similar_to', pattern: "row based matrix scan" },
];

export const template = {
  category: "Array",
  pattern: "Row sums",
  templateName: 'problem1672-main',
  title: "Richest Customer Wealth",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Aggregation", text: "Take max by row, or by column for another statement." },
    { name: "Result", text: "Return the row index instead of the sum." },
  ],
  patterns: [
    { name: "Row reduction", text: "Sum each row." },
    { name: "Track best", text: "Keep the maximum seen." },
  ],
};
