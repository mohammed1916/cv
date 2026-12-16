// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "BST deletion",
  "templateName": "problem450-delete-node-in-a-bst",
  "title": "Delete Node in a BST",
  "similarProblems": [
    {
      "number": 701,
      "title": "Insert into a Binary Search Tree",
      "relation": "similar_to",
      "pattern": "BST update"
    },
    {
      "number": 700,
      "title": "Search in a Binary Search Tree",
      "relation": "similar_to",
      "pattern": "BST search"
    },
    {
      "number": 98,
      "title": "Validate Binary Search Tree",
      "relation": "similar_to",
      "pattern": "BST ordering"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Predecessor",
      "text": "Use the in-order predecessor instead of the successor."
    },
    {
      "name": "Iterative",
      "text": "Track the parent to reattach the subtree."
    }
  ],
  "patterns": [
    {
      "name": "Three cases",
      "text": "No child, one child, two children."
    },
    {
      "name": "Successor swap",
      "text": "Copy the successor value, then delete it from the right subtree."
    }
  ]
};
