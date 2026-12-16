// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Minimum per group",
  templateName: "problem1070-minimum-per-group",
  title: "Product sales analysis III",
  similarProblems: [
    { number: 1075, title: "Project Employees I", relation: 'similar_to', pattern: "group and aggregate" },
    { number: 1083, title: "Sales Analysis II", relation: 'similar_to', pattern: "group and test for a condition" },
  ],
  code: python,
  commonChanges: [
    { name: "First vs last", text: "Use MAX instead of MIN to get the latest year." },
    { name: "Tie rows", text: "Keep all rows that share the minimum year." },
  ],
  patterns: [
    { name: "Subquery for min", text: "Find the minimum per product, then join back." },
    { name: "Window function", text: "RANK per product over year gives the same result." },
  ],
};
