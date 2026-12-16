// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Group, rank, and pick the top row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 586, title: "Customer Placing the Largest Number of Orders", relation: "similar_to", pattern: "group by one key and take the biggest group" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank rows inside each group" },
  { number: 1633, title: "Percentage of Users Attended a Contest", relation: "similar_to", pattern: "count per group against a total" },
];

export const template = {
  category: "SQL Aggregation",
  pattern: "Group, rank, and pick the top row",
  templateName: "group-rank-and-pick-the-top-row",
  title: "Movie Rating",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Date window", text: "Change the month filter to another range." },
    { name: "Tie order", text: "Swap the alphabetical tie-breaks for another rule." },
  ],
  patterns: [
    { name: "Filter then group", text: "Restrict rows before aggregating so the averages use the right data." },
    { name: "Union of answers", text: "Two separate queries are stacked into one result." },
  ],
};
