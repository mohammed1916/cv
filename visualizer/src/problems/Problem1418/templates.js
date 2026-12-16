// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count by two keys.
import { python } from './algorithm';

const SIMILAR = [
  { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "group by a key" },
  { number: 692, title: "Top K Frequent Words", relation: "similar_to", pattern: "count and order" },
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "count, then sort" },
];

export const template = {
  category: "Hash Grouping",
  pattern: "Count by two keys",
  templateName: "count-by-two-keys",
  title: "Display Table of Food Orders in a Restaurant",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Columns", text: "Add other columns." },
    { name: "Order", text: "Change the row order." },
  ],
  patterns: [
    { name: "Nested counts", text: "A map of maps holds the table." },
    { name: "Sort headers", text: "Sort the table and food names." },
  ],
};
