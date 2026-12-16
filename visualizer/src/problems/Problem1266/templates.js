// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Geometry",
  pattern: "Chebyshev distance",
  templateName: "problem1266-main",
  title: "Minimum Time Visiting All Points",
  similarProblems: [
    {
      "number": 1779,
      "title": "Find Nearest Point That Has the Same X or Y Coordinate",
      "relation": "similar_to",
      "pattern": "point distances"
    },
    {
      "number": 1232,
      "title": "Check If It Is a Straight Line",
      "relation": "similar_to",
      "pattern": "coordinate geometry"
    }
  ],
  code: python,
  commonChanges: [
    { name: "No diagonal moves", text: "Use the sum of the two gaps instead of the larger." },
    { name: "Free order", text: "The order is fixed here; free order would need a search." },
  ],
  patterns: [
    { name: "Diagonal then straight", text: "Move diagonally by the smaller gap and straight for the rest." },
    { name: "Sum of legs", text: "Add the cost of each leg in order." },
  ],
};
