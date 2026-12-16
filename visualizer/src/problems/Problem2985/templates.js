import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1251, title: "Average Selling Price", relation: "similar_to", pattern: "weighted average from counts" },
    { number: 1075, title: "Project Employees I", relation: "similar_to", pattern: "average of a joined table" },
  ],
  code: python,
  commonChanges: [
    { name: "Rounding", text: "Round the weighted mean to a different number of decimals." },
    { name: "Group by", text: "Group by a category to give a mean for each group." },
  ],
  patterns: [
    { name: "Weighted sum", text: "Multiply each item count by its order count and add them." },
    { name: "Divide by orders", text: "Divide that total by the total orders to get the mean." },
  ],
};
