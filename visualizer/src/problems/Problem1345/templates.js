// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Breadth-first search with grouped jumps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1306, title: "Jump Game III", relation: "similar_to", pattern: "reachability on an array of jumps" },
  { number: 127, title: "Word Ladder", relation: "similar_to", pattern: "shortest path where neighbors share a pattern" },
  { number: 752, title: "Open the Lock", relation: "similar_to", pattern: "fewest moves over implicit neighbors" },
];

export const template = {
  category: "Graph BFS",
  pattern: "Breadth-first search with grouped jumps",
  templateName: "breadth-first-search-with-grouped-jumps",
  title: "Jump Game IV",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Neighbor rule", text: "Change which positions count as neighbors." },
    { name: "Return value", text: "Return the path or the count; the search is the same." },
  ],
  patterns: [
    { name: "Clear after use", text: "Emptying a group stops repeated scans of equal values." },
    { name: "Level equals distance", text: "The BFS layer index is the answer." },
  ],
};
