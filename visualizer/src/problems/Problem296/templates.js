// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Median minimizes absolute distance",
  "templateName": "best-meeting-point",
  "title": "Best Meeting Point",
  "similarProblems": [
    {
      "number": 462,
      "title": "Minimum Moves to Equal Array Elements II",
      "relation": "similar_to",
      "pattern": "median minimizes absolute distance"
    },
    {
      "number": 317,
      "title": "Shortest Distance from All Buildings",
      "relation": "similar_to",
      "pattern": "median minimizes absolute distance"
    },
    {
      "number": 215,
      "title": "Kth Largest Element in an Array",
      "relation": "similar_to",
      "pattern": "median minimizes absolute distance"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Distance metric",
      "text": "Manhattan distance splits into independent row and column problems."
    },
    {
      "name": "Obstacles",
      "text": "With walls, switch to a breadth-first search from each person."
    }
  ],
  "patterns": [
    {
      "name": "Independent axes",
      "text": "Rows and columns can be solved separately."
    },
    {
      "name": "Median choice",
      "text": "The median of sorted positions gives the least total distance."
    }
  ]
};
