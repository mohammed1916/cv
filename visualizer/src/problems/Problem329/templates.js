// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Memoization",
  "pattern": "DFS with memo on a DAG",
  "templateName": "longest-increasing-path-in-a-matrix",
  "title": "Longest Increasing Path in a Matrix",
  "similarProblems": [
    {
      "number": 200,
      "title": "Number of Islands",
      "relation": "similar_to",
      "pattern": "dfs with memo on a dag"
    },
    {
      "number": 417,
      "title": "Pacific Atlantic Water Flow",
      "relation": "similar_to",
      "pattern": "dfs with memo on a dag"
    },
    {
      "number": 1631,
      "title": "Path With Minimum Effort",
      "relation": "similar_to",
      "pattern": "dfs with memo on a dag"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Order rule",
      "text": "Change the comparison for decreasing or equal paths."
    },
    {
      "name": "Peeling",
      "text": "A topological peel by indegree gives the same length."
    }
  ],
  "patterns": [
    {
      "name": "Strict increase makes a DAG",
      "text": "No cycle is possible, so memoization is safe."
    },
    {
      "name": "Cache per cell",
      "text": "Each cell is solved once."
    }
  ]
};
