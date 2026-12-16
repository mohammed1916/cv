// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Recursive query over a tree",
  templateName: "problem1270-main",
  title: "All People Report to the Given Manager",
  similarProblems: [
    {
      "number": 181,
      "title": "Employees Earning More Than Their Managers",
      "relation": "similar_to",
      "pattern": "join the table to itself on the manager link"
    },
    {
      "number": 570,
      "title": "Managers with at Least 5 Direct Reports",
      "relation": "similar_to",
      "pattern": "manager grouping"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Depth limit", text: "Stop the recursion after a fixed number of levels." },
    { name: "Add a level column", text: "Carry a counter to show how far each person is." },
  ],
  patterns: [
    { name: "Recursive common table expression", text: "A base query plus a step query repeated until no new rows." },
    { name: "Exclude the root", text: "Filter out the starting employee." },
  ],
};
