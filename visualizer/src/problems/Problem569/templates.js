// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL window functions",
  pattern: "Row number and group count",
  templateName: "row-number-and-group-count",
  title: "Median Employee Salary",
  similarProblems: [
    { number: 177, title: "Nth Highest Salary", relation: 'similar_to', pattern: "row number and group count" },
    { number: 176, title: "Second Highest Salary", relation: 'similar_to', pattern: "row number and group count" },
  ],
  code: python,
  commonChanges: [
    { name: "Statistic", text: "Use another percentile by changing the row range." },
    { name: "Even counts", text: "Include both middle rows for even groups." },
  ],
  patterns: [
    { name: "Rank in group", text: "Number rows per company by salary." },
    { name: "Middle range", text: "Keep ranks between half the count and half plus one." },
  ],
};
