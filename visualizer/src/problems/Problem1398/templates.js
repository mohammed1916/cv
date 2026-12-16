// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Flags per group, then filter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "exclude customers with a match" },
  { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "similar_to", pattern: "rows with no match" },
  { number: 1084, title: "Sales Analysis III", relation: "similar_to", pattern: "conditions across many rows" },
];

export const template = {
  category: "SQL Anti-Join",
  pattern: "Flags per group, then filter",
  templateName: "flags-per-group-then-filter",
  title: "Customers Who Bought Products A and B but Not C",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Products", text: "Change the required and forbidden products." },
    { name: "Method", text: "Use HAVING with conditional counts." },
  ],
  patterns: [
    { name: "Conditional counts", text: "Count rows matching each product." },
    { name: "Group filter", text: "Filter after grouping." },
  ],
};
