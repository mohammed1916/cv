// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "BFS",
  "pattern": "BFS from each source",
  "templateName": "shortest-distance-from-all-buildings",
  "title": "Shortest Distance from All Buildings",
  "similarProblems": [
    {
      "number": 286,
      "title": "Walls and Gates",
      "relation": "similar_to",
      "pattern": "bfs from each source"
    },
    {
      "number": 542,
      "title": "01 Matrix",
      "relation": "similar_to",
      "pattern": "bfs from each source"
    },
    {
      "number": 994,
      "title": "Rotting Oranges",
      "relation": "similar_to",
      "pattern": "bfs from each source"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Multi-source",
      "text": "Start one search from all sources to get the nearest source distance."
    },
    {
      "name": "Obstacles",
      "text": "Treat other cell kinds as blocked."
    }
  ],
  "patterns": [
    {
      "name": "Accumulate distances",
      "text": "Add each search's distance into a shared grid."
    },
    {
      "name": "Reach count",
      "text": "Count how many buildings reached each cell."
    }
  ]
};
