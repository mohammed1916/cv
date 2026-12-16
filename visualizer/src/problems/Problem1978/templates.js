// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check each manager id against the list of employees.
import { python } from './algorithm';

const SIMILAR = [
  { number: 181, title: "Employees Earning More Than Their Managers", relation: 'similar_to', pattern: "compares an employee with their manager" },
  { number: 1731, title: "The Number of Employees Which Report to Each Employee", relation: 'similar_to', pattern: "uses the manager column" },
];

export const template = {
  category: "Set and filter",
  pattern: "Anti-join on manager id",
  templateName: "missing-manager-filter",
  title: "Employees whose manager left",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different salary rule", text: "Change the pay threshold." },
    { name: "Count only", text: "Return a count instead of ids." },
  ],
  patterns: [
    { name: "Set of ids", text: "Hold every employee id in a set." },
    { name: "Filter in order", text: "Check salary, then manager." },
  ],
};
