// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL",
  pattern: "Filter, group, threshold",
  templateName: "problem1327-filter-group-threshold",
  title: "List the Products Ordered in a Period",
  similarProblems: [
    { number: 1084, title: "Sales Analysis III", relation: 'similar_to', pattern: "filter by date range" },
    { number: 1511, title: "Customer Order Frequency", relation: 'similar_to', pattern: "group by month with a threshold" },
  ],
  code: python,
  commonChanges: [
    { name: "Period", text: "Change the month filter to another date range." },
    { name: "Threshold", text: "Change the HAVING value." },
  ],
  patterns: [
    { name: "Filter dates", text: "Keep rows in one month." },
    { name: "Group and filter", text: "Group by product and keep groups at or above the threshold." },
  ],
};
