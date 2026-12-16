// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Window running total",
  templateName: "problem1308-main",
  title: "Running Total for Different Genders",
  similarProblems: [
    {
      "number": 1204,
      "title": "Last Person to Fit in the Bus",
      "relation": "similar_to",
      "pattern": "running totals with a window"
    },
    {
      "number": 1280,
      "title": "Students and Examinations",
      "relation": "similar_to",
      "pattern": "group and join"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Other order", text: "Order by a different column to change the running sequence." },
    { name: "No window", text: "Use a self join to sum all earlier dates." },
  ],
  patterns: [
    { name: "Partition by group", text: "Each gender has its own running sum." },
    { name: "Order by date", text: "The window sums earlier rows up to the current one." },
  ],
};
