// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Matrix",
  "pattern": "Count ship heads",
  "templateName": "problem419-battleships-in-a-board",
  "title": "Battleships in a Board",
  "similarProblems": [
    {
      "number": 200,
      "title": "Number of Islands",
      "relation": "similar_to",
      "pattern": "count connected groups"
    },
    {
      "number": 463,
      "title": "Island Perimeter",
      "relation": "similar_to",
      "pattern": "scan grid cells and neighbours"
    },
    {
      "number": 695,
      "title": "Max Area of Island",
      "relation": "similar_to",
      "pattern": "grid scan"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Modify board",
      "text": "A DFS flood fill counts without the head trick but changes the board."
    },
    {
      "name": "Diagonal contact",
      "text": "Different adjacency rules change the head test."
    }
  ],
  "patterns": [
    {
      "name": "Count heads",
      "text": "Count one cell per ship instead of tracing it."
    },
    {
      "name": "One pass",
      "text": "No extra memory and no change to the board."
    }
  ]
};
