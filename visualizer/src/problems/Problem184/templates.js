// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "top three distinct salaries per department" },
  { number: 176, title: "Second Highest Salary", relation: "similar_to", pattern: "rank within a table" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: "similar_to", pattern: "join on keys" },
];

export const template = {
  category: "SQL grouping",
  pattern: "Group maximum then match",
  templateName: "dept-max",
  title: "Department Highest Salary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Top n", text: "Use a dense rank per department to keep the top n." },
    { name: "Ties", text: "Dense rank keeps ties while row number cuts them." },
  ],
  patterns: [
    { name: "Max per group", text: "A grouped maximum is joined back to the employees." },
    { name: "Join department names", text: "Join the department table for the readable name." },
  ],
};
