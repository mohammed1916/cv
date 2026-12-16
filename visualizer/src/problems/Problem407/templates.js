// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Heap",
  "pattern": "Boundary heap",
  "templateName": "problem407-trapping-rain-water-ii",
  "title": "Trapping Rain Water II",
  "similarProblems": [
    {
      "number": 42,
      "title": "Trapping Rain Water",
      "relation": "variation_of",
      "pattern": "same boundary idea in one dimension"
    },
    {
      "number": 778,
      "title": "Swim in Rising Water",
      "relation": "similar_to",
      "pattern": "heap-driven expansion from the border"
    },
    {
      "number": 1631,
      "title": "Path With Minimum Effort",
      "relation": "similar_to",
      "pattern": "heap-driven expansion in a grid"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Neighbours",
      "text": "Include diagonals only if the problem lets water flow diagonally."
    },
    {
      "name": "Lid level",
      "text": "Track the running maximum boundary instead of the cell height."
    }
  ],
  "patterns": [
    {
      "name": "Lowest wall first",
      "text": "The lowest boundary decides the water level of what it touches."
    },
    {
      "name": "Visit once",
      "text": "Mark cells when pushed so each is handled once."
    }
  ]
};
