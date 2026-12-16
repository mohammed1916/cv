// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "DFS",
  "pattern": "Level-order running total",
  "templateName": "nested-list-weight-sum-ii",
  "title": "Nested List Weight Sum II",
  "similarProblems": [
    {
      "number": 339,
      "title": "Nested List Weight Sum",
      "relation": "similar_to",
      "pattern": "level-order running total"
    },
    {
      "number": 341,
      "title": "Flatten Nested List Iterator",
      "relation": "similar_to",
      "pattern": "level-order running total"
    },
    {
      "number": 385,
      "title": "Mini Parser",
      "relation": "similar_to",
      "pattern": "level-order running total"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Weight",
      "text": "Switch to depth weights for the original variant."
    },
    {
      "name": "Single pass",
      "text": "Compute the maximum depth first, then weight each value."
    }
  ],
  "patterns": [
    {
      "name": "Running sum trick",
      "text": "Adding the level sum again each level weights shallow values more."
    },
    {
      "name": "Max depth formula",
      "text": "Weight equals maximum depth minus depth plus one."
    }
  ]
};
