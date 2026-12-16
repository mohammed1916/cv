// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Distance groups",
  "templateName": "problem447-number-of-boomerangs",
  "title": "Number of Boomerangs",
  "similarProblems": [
    {
      "number": 149,
      "title": "Max Points on a Line",
      "relation": "similar_to",
      "pattern": "group points by a relation to one point"
    },
    {
      "number": 356,
      "title": "Line Reflection",
      "relation": "similar_to",
      "pattern": "point relations by hash"
    },
    {
      "number": 1,
      "title": "Two Sum",
      "relation": "similar_to",
      "pattern": "hash map lookup"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Unordered",
      "text": "Use m choose 2 for unordered pairs."
    },
    {
      "name": "Distance",
      "text": "Use squared distance to avoid floats."
    }
  ],
  "patterns": [
    {
      "name": "Group per pivot",
      "text": "Count points by distance from each pivot."
    },
    {
      "name": "Reset the map",
      "text": "Start each pivot with a fresh map."
    }
  ]
};
