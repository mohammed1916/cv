// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Left-leaf test",
  "templateName": "problem404-sum-of-left-leaves",
  "title": "Sum of Left Leaves",
  "similarProblems": [
    {
      "number": 112,
      "title": "Path Sum",
      "relation": "similar_to",
      "pattern": "tree traversal with a condition at leaves"
    },
    {
      "number": 129,
      "title": "Sum Root to Leaf Numbers",
      "relation": "similar_to",
      "pattern": "tree traversal summing at leaves"
    },
    {
      "number": 104,
      "title": "Maximum Depth of Binary Tree",
      "relation": "similar_to",
      "pattern": "simple tree recursion"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Right leaves",
      "text": "Test the right child instead for the mirrored version."
    },
    {
      "name": "Iterative",
      "text": "Use a stack or queue that carries the left-child flag."
    }
  ],
  "patterns": [
    {
      "name": "Pass a flag down",
      "text": "Tell each node whether it is a left child."
    },
    {
      "name": "Test at leaves",
      "text": "Add only when both children are missing."
    }
  ]
};
