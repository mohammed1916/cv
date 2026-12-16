// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Conditional sums per group.
import { python } from './algorithm';

const SIMILAR = [
  { number: 586, title: "Customer Placing the Largest Number of Orders", relation: "similar_to", pattern: "group and aggregate" },
  { number: 1633, title: "Percentage of Users Attended a Contest", relation: "similar_to", pattern: "count per group" },
  { number: 1084, title: "Sales Analysis III", relation: "similar_to", pattern: "conditions over grouped rows" },
];

export const template = {
  category: "SQL Aggregation",
  pattern: "Conditional sums per group",
  templateName: "conditional-sums-per-group",
  title: "Capital Gain/Loss",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Metric", text: "Use a count or average." },
    { name: "Condition", text: "Add a date filter." },
  ],
  patterns: [
    { name: "Signed sum", text: "Sells count positive and buys negative." },
    { name: "Group by key", text: "One row for each stock." },
  ],
};
