// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Union Find",
  "pattern": "Incremental union find",
  "templateName": "number-of-islands-ii",
  "title": "Number of Islands II",
  "similarProblems": [
    {
      "number": 200,
      "title": "Number of Islands",
      "relation": "similar_to",
      "pattern": "incremental union find"
    },
    {
      "number": 547,
      "title": "Number of Provinces",
      "relation": "similar_to",
      "pattern": "incremental union find"
    },
    {
      "number": 684,
      "title": "Redundant Connection",
      "relation": "similar_to",
      "pattern": "incremental union find"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Removals",
      "text": "Reverse the process to handle removals offline."
    },
    {
      "name": "Neighbours",
      "text": "Add diagonal offsets to count eight-way islands."
    }
  ],
  "patterns": [
    {
      "name": "Count adjusts per add",
      "text": "Add one, subtract one for each successful union."
    },
    {
      "name": "Flat index",
      "text": "Map each cell to row times width plus column."
    }
  ]
};
