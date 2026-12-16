// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Rank inside each group.
import { python } from './algorithm';

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: "similar_to", pattern: "pick the second value" },
  { number: 177, title: "Nth Highest Salary", relation: "similar_to", pattern: "pick the nth value" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank within each group" },
];

export const template = {
  category: "SQL Ranking",
  pattern: "Rank inside each group",
  templateName: "rank-inside-each-group",
  title: "Get the Second Most Recent Activity",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rank n", text: "Change the rank number." },
    { name: "Order", text: "Rank by a different column." },
  ],
  patterns: [
    { name: "Partition by user", text: "Ranks restart for each user." },
    { name: "Fallback rule", text: "Use the count to fall back to rank one." },
  ],
};
