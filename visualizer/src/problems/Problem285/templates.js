// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Binary Search Tree",
  "pattern": "Descend and remember the last left turn",
  "templateName": "inorder-successor-in-bst",
  "title": "Inorder Successor in BST",
  "similarProblems": [
    {
      "number": 173,
      "title": "Binary Search Tree Iterator",
      "relation": "similar_to",
      "pattern": "descend and remember the last left turn"
    },
    {
      "number": 98,
      "title": "Validate Binary Search Tree",
      "relation": "similar_to",
      "pattern": "descend and remember the last left turn"
    },
    {
      "number": 235,
      "title": "Lowest Common Ancestor of a Binary Search Tree",
      "relation": "similar_to",
      "pattern": "descend and remember the last left turn"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Predecessor",
      "text": "Mirror the turns to find the previous node instead."
    },
    {
      "name": "Parent pointers",
      "text": "With parent links, climb instead of searching from the root."
    }
  ],
  "patterns": [
    {
      "name": "Candidate on left turn",
      "text": "Each time the walk goes left, the current node becomes a possible answer."
    },
    {
      "name": "Right subtree minimum",
      "text": "If the target has a right child, the answer is that subtree's leftmost node."
    }
  ]
};
