// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Filter by length.
import { python } from './algorithm';

const SIMILAR = [
  { number: 595, title: "Big Countries", relation: 'similar_to', pattern: "row filter" },
  { number: 1757, title: "Recyclable and Low Fat Products", relation: 'similar_to', pattern: "filter with a simple condition" },
];

export const template = {
  category: "Database",
  pattern: "Filter by length",
  templateName: 'problem1683-main',
  title: "Invalid Tweets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Limit", text: "Change the length threshold." },
    { name: "Column", text: "Return different columns." },
  ],
  patterns: [
    { name: "Length function", text: "Use a string length measure." },
    { name: "WHERE clause", text: "Keep only matching rows." },
  ],
};
