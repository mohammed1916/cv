// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Left-child right-sibling",
  "templateName": "problem431-encode-nary-to-binary-tree",
  "title": "Encode N-ary Tree to Binary Tree",
  "similarProblems": [
    {
      "number": 428,
      "title": "Serialize and Deserialize N-ary Tree",
      "relation": "similar_to",
      "pattern": "N-ary tree conversion"
    },
    {
      "number": 297,
      "title": "Serialize and Deserialize Binary Tree",
      "relation": "similar_to",
      "pattern": "tree conversion"
    },
    {
      "number": 449,
      "title": "Serialize and Deserialize BST",
      "relation": "similar_to",
      "pattern": "tree conversion"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Reverse direction",
      "text": "Decode by walking left once then following right links."
    },
    {
      "name": "Order",
      "text": "Keep sibling order by chaining children left to right."
    }
  ],
  "patterns": [
    {
      "name": "Two pointers per node",
      "text": "Left means first child, right means next sibling."
    },
    {
      "name": "Chain children",
      "text": "Each child links to the next child via right."
    }
  ]
};
