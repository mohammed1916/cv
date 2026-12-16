// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Group and sum",
  templateName: "problem1069-group-and-sum",
  title: "Product sales analysis II",
  similarProblems: [
    { number: 1075, title: "Project Employees I", relation: 'similar_to', pattern: "group and aggregate" },
    { number: 1070, title: "Product Sales Analysis III", relation: 'similar_to', pattern: "group by product" },
  ],
  code: python,
  commonChanges: [
    { name: "Aggregate", text: "Swap SUM for COUNT or AVG to change the aggregate." },
    { name: "Group key", text: "Group by a different column for a different breakdown." },
  ],
  patterns: [
    { name: "Group by", text: "Group by product id and sum." },
    { name: "Alias", text: "Name the aggregate column in the result." },
  ],
};
