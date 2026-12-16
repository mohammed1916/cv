// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Preorder BST codec",
  "templateName": "problem449-serialize-and-deserialize-bst",
  "title": "Serialize and Deserialize BST",
  "similarProblems": [
    {
      "number": 297,
      "title": "Serialize and Deserialize Binary Tree",
      "relation": "variation_of",
      "pattern": "needs null markers for general trees"
    },
    {
      "number": 428,
      "title": "Serialize and Deserialize N-ary Tree",
      "relation": "similar_to",
      "pattern": "tree to string and back"
    },
    {
      "number": 701,
      "title": "Insert into a Binary Search Tree",
      "relation": "similar_to",
      "pattern": "BST insertion"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Insert each",
      "text": "Insert preorder values one by one for a simpler rebuild."
    },
    {
      "name": "Compact form",
      "text": "Use fixed-width or varint bytes for compact output."
    }
  ],
  "patterns": [
    {
      "name": "Bounds from BST order",
      "text": "Each node must lie between its lower and upper bound."
    },
    {
      "name": "No null markers",
      "text": "The ordering replaces markers for missing children."
    }
  ]
};
