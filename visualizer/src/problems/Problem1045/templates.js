// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Group and compare to total",
  templateName: "problem1045-group-and-compare-to-total",
  title: "Customers who bought all products",
  similarProblems: [
    { number: 1076, title: "Project Employees II", relation: 'similar_to', pattern: "group and keep rows matching a count" },
    { number: 1280, title: "Students and Examinations", relation: 'similar_to', pattern: "combine tables and count per group" },
  ],
  code: python,
  commonChanges: [
    { name: "Total source", text: "The total count can come from a subquery instead of a literal." },
    { name: "Distinct count", text: "Count distinct values so repeats do not inflate the number." },
  ],
  patterns: [
    { name: "Group then having", text: "Group per key and filter groups with HAVING." },
    { name: "Count equality", text: "Comparing a count with a total tests whether all items are covered." },
  ],
};
