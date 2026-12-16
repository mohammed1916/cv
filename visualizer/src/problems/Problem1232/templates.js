// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Geometry",
  pattern: "Cross product collinearity",
  templateName: "problem1232-main",
  title: "Check If It Is a Straight Line",
  similarProblems: [
    {
      "number": 149,
      "title": "Max Points on a Line",
      "relation": "similar_to",
      "pattern": "points on one line"
    },
    {
      "number": 836,
      "title": "Rectangle Overlap",
      "relation": "similar_to",
      "pattern": "coordinate comparison"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Three points only", text: "For three points a single cross product decides." },
    { name: "Slopes instead", text: "Compare slopes only if vertical lines are handled separately." },
  ],
  patterns: [
    { name: "Cross product", text: "Two vectors are parallel when their cross product is zero, with no division." },
    { name: "Fix a reference", text: "Compare every point against the first two." },
  ],
};
