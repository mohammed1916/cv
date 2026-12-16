// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: String function and sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 595, title: "Big Countries", relation: 'similar_to', pattern: "simple row filter" },
  { number: 1757, title: "Recyclable and Low Fat Products", relation: 'similar_to', pattern: "row filtering by condition" },
];

export const template = {
  category: "Database",
  pattern: "String function and sort",
  templateName: 'problem1667-main',
  title: "Fix Names in a Table",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Format", text: "Change the case rule, for example uppercase everything." },
    { name: "Order", text: "Change the ORDER BY column." },
  ],
  patterns: [
    { name: "Concat of upper and lower", text: "Handle the first letter separately." },
    { name: "Order by key", text: "Sort the result by id." },
  ],
};
