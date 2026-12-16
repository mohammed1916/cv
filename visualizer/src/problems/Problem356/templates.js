// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Mirror sum with point set",
  "templateName": "line-reflection",
  "title": "Line Reflection",
  "similarProblems": [
    {
      "number": 149,
      "title": "Max Points on a Line",
      "relation": "similar_to",
      "pattern": "mirror sum with point set"
    },
    {
      "number": 447,
      "title": "Number of Boomerangs",
      "relation": "similar_to",
      "pattern": "mirror sum with point set"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Line orientation",
      "text": "Use y values for a horizontal line."
    },
    {
      "name": "Many lines",
      "text": "Collect candidate lines from pair sums."
    }
  ],
  "patterns": [
    {
      "name": "Axis from extremes",
      "text": "Minimum plus maximum x gives twice the axis."
    },
    {
      "name": "Set of points",
      "text": "A set answers each partner lookup in constant time."
    }
  ]
};
