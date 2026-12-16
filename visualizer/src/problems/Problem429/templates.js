// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Level-order queue",
  "templateName": "problem429-n-ary-tree-level-order-traversal",
  "title": "N-ary Tree Level Order Traversal",
  "similarProblems": [
    {
      "number": 102,
      "title": "Binary Tree Level Order Traversal",
      "relation": "similar_to",
      "pattern": "level-order traversal"
    },
    {
      "number": 559,
      "title": "Maximum Depth of N-ary Tree",
      "relation": "similar_to",
      "pattern": "traverse an N-ary tree"
    },
    {
      "number": 589,
      "title": "N-ary Tree Preorder Traversal",
      "relation": "similar_to",
      "pattern": "traverse an N-ary tree"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Zigzag",
      "text": "Reverse alternate levels for a zigzag order."
    },
    {
      "name": "Depth only",
      "text": "Count levels to find the depth instead of recording values."
    }
  ],
  "patterns": [
    {
      "name": "Snapshot size",
      "text": "Take the queue size at the start of each level."
    },
    {
      "name": "Children in order",
      "text": "Push all children from left to right."
    }
  ]
};
