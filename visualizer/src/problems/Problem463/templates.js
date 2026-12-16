// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Matrix",
  "pattern": "Edge counting",
  "templateName": "problem463-island-perimeter",
  "title": "Island Perimeter",
  "similarProblems": [
    {
      "number": 200,
      "title": "Number of Islands",
      "relation": "similar_to",
      "pattern": "scan a grid of land cells"
    },
    {
      "number": 695,
      "title": "Max Area of Island",
      "relation": "similar_to",
      "pattern": "scan a grid of land cells"
    },
    {
      "number": 419,
      "title": "Battleships in a Board",
      "relation": "similar_to",
      "pattern": "scan a grid of cells"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Check each side",
      "text": "Count a side when its neighbour is water or outside."
    },
    {
      "name": "Holes",
      "text": "Interior water does not add, but lakes would need a flood fill."
    }
  ],
  "patterns": [
    {
      "name": "Local contribution",
      "text": "Each cell adds its own open sides."
    },
    {
      "name": "No search needed",
      "text": "A single pass suffices."
    }
  ]
};
