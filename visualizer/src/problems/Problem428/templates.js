// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Preorder with child count",
  "templateName": "problem428-serialize-deserialize-nary-tree",
  "title": "Serialize and Deserialize N-ary Tree",
  "similarProblems": [
    {
      "number": 297,
      "title": "Serialize and Deserialize Binary Tree",
      "relation": "similar_to",
      "pattern": "tree to string and back"
    },
    {
      "number": 449,
      "title": "Serialize and Deserialize BST",
      "relation": "similar_to",
      "pattern": "tree to string and back"
    },
    {
      "number": 431,
      "title": "Encode N-ary Tree to Binary Tree",
      "relation": "similar_to",
      "pattern": "N-ary tree conversion"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Format",
      "text": "Use brackets or a count; both let the reader know when children end."
    },
    {
      "name": "Level order",
      "text": "Use a queue to serialise by levels."
    }
  ],
  "patterns": [
    {
      "name": "Preorder with sizes",
      "text": "The count tells how many children to read."
    },
    {
      "name": "Recursive rebuild",
      "text": "Each recursive call consumes its own subtree tokens."
    }
  ]
};
