// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: First-index map.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "map from a value to the index where it was first seen" },
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "indices stored per character" },
];

export const template = {
  category: "Hash Table",
  pattern: "First-index map",
  templateName: 'problem1624-main',
  title: "Largest Substring Between Two Equal Characters",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gap measure", text: "Change the distance formula to include the endpoints to count the letters themselves." },
    { name: "Last versus first", text: "Store the last index instead to find the shortest gap." },
  ],
  patterns: [
    { name: "First seen index", text: "Write an index once and never overwrite it." },
    { name: "Update the best at each repeat", text: "Each later copy is compared against the stored first index." },
  ],
};
