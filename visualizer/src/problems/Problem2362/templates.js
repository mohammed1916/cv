// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: "Total per invoice, pick the top, list its lines",
  templateName: 'approach-group-and-sum',
  title: 'Generate the Invoice',
  similarProblems: [
    { number: 586, title: "Customer Placing the Largest Number of Orders", relation: "similar_to", pattern: "find the group with the largest total" },
    { number: 1076, title: "Project Employees II", relation: "similar_to", pattern: "pick the best group and handle ties" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Tie rule", text: "Order by total descending and invoice ID ascending, then take the first." },
    { name: "Line totals", text: "Compute each line as price times quantity before summing." },
  ],
  patterns: [
    { name: "Group and sum", text: "Total each invoice, then rank the totals." },
    { name: "Join back", text: "Join the winning invoice ID back to the lines to list them." },
  ],
};
