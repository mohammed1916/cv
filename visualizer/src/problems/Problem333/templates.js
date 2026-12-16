// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Post-order with min and max",
  "templateName": "largest-bst-subtree",
  "title": "Largest BST Subtree",
  "similarProblems": [
    {
      "number": 98,
      "title": "Validate Binary Search Tree",
      "relation": "similar_to",
      "pattern": "post-order with min and max"
    },
    {
      "number": 543,
      "title": "Diameter of Binary Tree",
      "relation": "similar_to",
      "pattern": "post-order with min and max"
    },
    {
      "number": 124,
      "title": "Binary Tree Maximum Path Sum",
      "relation": "similar_to",
      "pattern": "post-order with min and max"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Metric",
      "text": "Count height or sum instead of size."
    },
    {
      "name": "Duplicates",
      "text": "Change the strictness of the comparisons."
    }
  ],
  "patterns": [
    {
      "name": "Bottom-up summary",
      "text": "Each child reports validity, size and value range."
    },
    {
      "name": "Combine test",
      "text": "Left max below root and right min above root."
    }
  ]
};
