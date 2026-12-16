// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Graph",
  "pattern": "Topological order check",
  "templateName": "problem444-sequence-reconstruction",
  "title": "Sequence Reconstruction",
  "similarProblems": [
    {
      "number": 210,
      "title": "Course Schedule II",
      "relation": "similar_to",
      "pattern": "topological sort"
    },
    {
      "number": 269,
      "title": "Alien Dictionary",
      "relation": "similar_to",
      "pattern": "order from pairwise rules"
    },
    {
      "number": 207,
      "title": "Course Schedule",
      "relation": "similar_to",
      "pattern": "cycle detection by topological sort"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Adjacent check",
      "text": "Verify that each adjacent pair of org appears in some sequence instead."
    },
    {
      "name": "Missing values",
      "text": "Reject sequences with values outside org."
    }
  ],
  "patterns": [
    {
      "name": "Unique topological order",
      "text": "Exactly one node is ready at each step."
    },
    {
      "name": "Edges from neighbours",
      "text": "Only adjacent pairs of each sequence are needed."
    }
  ]
};
