// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1236, title: "Web Crawler", relation: 'similar_to', pattern: "keep state across operations" },
  { number: 146, title: "LRU Cache", relation: 'similar_to', pattern: "design a structure with several operations" },
  { number: 705, title: "Design HashSet", relation: 'similar_to', pattern: "store and remove items by key" },
];

export const template = {
  category: "Design",
  pattern: "Row ids with a counter",
  templateName: "design-sql",
  title: "Design SQL",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More tables", text: "Keep a map from table name to its own rows and counter." },
    { name: "Reuse ids", text: "Reusing freed ids needs a free list instead of a counter." },
  ],
  patterns: [
    { name: "Next id counter", text: "Each insert takes the counter value, then increments it." },
    { name: "Row map", text: "Rows are stored by id so delete and select are direct lookups." },
  ],
};
