// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Level-limited BFS",
  templateName: "problem1311-main",
  title: "Get Watched Videos by Your Friends",
  similarProblems: [
    {
      "number": 1091,
      "title": "Shortest Path in Binary Matrix",
      "relation": "similar_to",
      "pattern": "level search"
    },
    {
      "number": 133,
      "title": "Clone Graph",
      "relation": "similar_to",
      "pattern": "graph traversal"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Within the level", text: "Count videos in all levels up to k instead of exactly k." },
    { name: "Different sort", text: "Change the sort key." },
  ],
  patterns: [
    { name: "Stop at the level", text: "Search exactly k levels away." },
    { name: "Count then sort", text: "Sort by count then by name." },
  ],
};
