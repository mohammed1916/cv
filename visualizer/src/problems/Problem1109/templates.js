// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Difference array",
  pattern: "Range add",
  templateName: "problem1109-range-add",
  title: "Corporate flight bookings",
  similarProblems: [
    { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "range adds with a difference array" },
    { number: 370, title: "Range Addition", relation: 'similar_to', pattern: "difference array" },
  ],
  code: python,
  commonChanges: [
    { name: "Indexing", text: "One-based flights need an index shift." },
    { name: "Query", text: "Prefix sums give each position." },
  ],
  patterns: [
    { name: "Add at start", text: "Add seats at the first flight." },
    { name: "Subtract after end", text: "Subtract just after the last flight." },
  ],
};
