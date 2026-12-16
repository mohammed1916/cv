// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: order then first rows. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 184, title: "Department Highest Salary", relation: "similar_to", pattern: "pick a top row per group" },
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "compare neighbouring rows" },
];

const CODE = "import pandas as pd\n\ndef first_three(employees):\n    return employees.head(3)\n";

export const template = {
  category: "Database",
  pattern: "Order then first rows",
  templateName: "order-first-rows",
  title: "Display the First Three Rows",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ordering", text: "Rows are sorted by the requested field." },
    { name: "First three", text: "The first three rows are returned." },
    { name: "Fewer rows", text: "A table with fewer rows returns them all." },
  ],
  patterns: [
    { name: "Sort first", text: "Ordering comes before the limit." },
    { name: "Limit", text: "Keep only the top rows." },
  ],
};
