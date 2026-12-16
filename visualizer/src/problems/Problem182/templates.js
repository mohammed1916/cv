// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 181, title: "Employees Earning More Than Their Managers", relation: "similar_to", pattern: "compare rows from one table" },
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "missing matches" },
  { number: 196, title: "Delete Duplicate Emails", relation: "similar_to", pattern: "remove repeated rows" },
];

export const template = {
  category: "SQL grouping",
  pattern: "Group and filter by count",
  templateName: "group-having",
  title: "Duplicate Emails",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Threshold", text: "Change the count test for another number of repeats." },
    { name: "Case", text: "Lower-case the email before grouping if case should not matter." },
  ],
  patterns: [
    { name: "Group then filter", text: "The count filter applies after grouping, not before." },
    { name: "Distinct result", text: "Each repeated email is listed once." },
  ],
};
