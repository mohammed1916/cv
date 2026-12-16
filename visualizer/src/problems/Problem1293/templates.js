// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Search over cell and budget",
  templateName: "problem1293-main",
  title: "Shortest Path in a Grid with Obstacles Elimination",
  similarProblems: [
    {
      "number": 1091,
      "title": "Shortest Path in Binary Matrix",
      "relation": "similar_to",
      "pattern": "grid shortest path"
    },
    {
      "number": 787,
      "title": "Cheapest Flights Within K Stops",
      "relation": "similar_to",
      "pattern": "search with a limited resource"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different budget", text: "Replace removals with another limited resource such as fuel." },
    { name: "Shortcut when k is large", text: "If k covers a straight path, return the Manhattan distance." },
  ],
  patterns: [
    { name: "State with budget", text: "The visited set is keyed by cell and remaining removals." },
    { name: "Level order", text: "A queue yields the shortest steps first." },
  ],
};
