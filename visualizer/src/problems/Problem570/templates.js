// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL aggregation",
  pattern: "Group and count with filter",
  templateName: "group-and-count-with-filter",
  title: "Managers with at Least 5 Direct Reports",
  similarProblems: [
    { number: 181, title: "Employees Earning More Than Their Managers", relation: 'similar_to', pattern: "group and count with filter" },
    { number: 1731, title: "The Number of Employees Which Report to Each Employee", relation: 'similar_to', pattern: "group and count with filter" },
  ],
  code: python,
  commonChanges: [
    { name: "Threshold", text: "Change the count in the having clause." },
    { name: "Join", text: "Join back to get the manager name." },
  ],
  patterns: [
    { name: "Group by manager", text: "Count rows sharing the same manager id." },
    { name: "Having filter", text: "Filter on the group count, not on rows." },
  ],
};
