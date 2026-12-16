// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Multi-column ordering",
  templateName: "sort-the-olympic-table",
  title: "Sort the Olympic Table",
  similarProblems: [
    { number: 1407, title: "Top Travellers", relation: "similar_to", pattern: "order by a total descending then by name" },
    { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "multi-column ordering" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie breaker", text: "Add the next column to the order by to resolve ties in a fixed way." },
    { name: "Direction", text: "Gold, silver and bronze sort descending but the name sorts ascending." },
  ],
  patterns: [
    { name: "Order by columns", text: "List the columns in priority order with the right direction each." },
    { name: "Name last", text: "The country name is only a tie breaker, so it comes last in the ordering." },
  ],
};
