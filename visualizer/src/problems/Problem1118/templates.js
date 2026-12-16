// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Date math",
  pattern: "Month length table",
  templateName: "problem1118-month-length-table",
  title: "Number of days in a month",
  similarProblems: [
    { number: 1154, title: "Day of the Year", relation: 'similar_to', pattern: "month lengths and leap rule" },
    { number: 1185, title: "Day of the Week", relation: 'similar_to', pattern: "calendar arithmetic" },
  ],
  code: python,
  commonChanges: [
    { name: "Leap rule", text: "Years divisible by 100 need divisibility by 400." },
    { name: "Table", text: "Use a table of month lengths." },
  ],
  patterns: [
    { name: "Lookup table", text: "Index the days by month." },
    { name: "Leap check", text: "Add one day to February in a leap year." },
  ],
};
