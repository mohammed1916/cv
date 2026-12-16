// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Prefix sums on a path",
  "templateName": "problem437-path-sum-iii",
  "title": "Path Sum III",
  "similarProblems": [
    {
      "number": 112,
      "title": "Path Sum",
      "relation": "similar_to",
      "pattern": "path sum on a tree"
    },
    {
      "number": 113,
      "title": "Path Sum II",
      "relation": "similar_to",
      "pattern": "path sum on a tree"
    },
    {
      "number": 560,
      "title": "Subarray Sum Equals K",
      "relation": "similar_to",
      "pattern": "prefix sum counts"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Remove on return",
      "text": "Undo the prefix count when leaving a node."
    },
    {
      "name": "Targets",
      "text": "Change the target and nothing else needs to change."
    }
  ],
  "patterns": [
    {
      "name": "Prefix map",
      "text": "Count how many prefixes equal current minus target."
    },
    {
      "name": "Backtrack counts",
      "text": "Prefix counts only cover the current root path."
    }
  ]
};
