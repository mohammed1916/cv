// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Join on a date range",
  templateName: "problem1251-main",
  title: "Average Selling Price",
  similarProblems: [
    {
      "number": 1280,
      "title": "Students and Examinations",
      "relation": "similar_to",
      "pattern": "join then aggregate"
    },
    {
      "number": 1633,
      "title": "Percentage of Users Attended a Contest",
      "relation": "similar_to",
      "pattern": "aggregate with a ratio"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Keep unsold products", text: "Use a left join and coalesce so products without sales show zero." },
    { name: "Weighted average", text: "Divide total revenue by total units, not average the prices." },
  ],
  patterns: [
    { name: "Range join", text: "Join each sale to the price whose range contains the date." },
    { name: "Weighted aggregate", text: "Sum price times units over sum of units." },
  ],
};
