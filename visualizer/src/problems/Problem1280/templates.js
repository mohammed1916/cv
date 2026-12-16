// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Cross join then count",
  templateName: "problem1280-main",
  title: "Students and Examinations",
  similarProblems: [
    {
      "number": 1251,
      "title": "Average Selling Price",
      "relation": "similar_to",
      "pattern": "join with aggregation"
    },
    {
      "number": 1633,
      "title": "Percentage of Users Attended a Contest",
      "relation": "similar_to",
      "pattern": "count and group"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Skip unmatched", text: "Use an inner join to drop zero rows." },
    { name: "Sum instead of count", text: "Replace the count with a sum for totals." },
  ],
  patterns: [
    { name: "Cross join", text: "Pair every student with every subject." },
    { name: "Left join then count", text: "Count matching exam rows and keep zero." },
  ],
};
