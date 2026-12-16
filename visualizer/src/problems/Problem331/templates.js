// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Slot counting",
  "templateName": "verify-preorder-serialization-of-a-binary-tree",
  "title": "Verify Preorder Serialization of a Binary Tree",
  "similarProblems": [
    {
      "number": 297,
      "title": "Serialize and Deserialize Binary Tree",
      "relation": "similar_to",
      "pattern": "slot counting"
    },
    {
      "number": 105,
      "title": "Construct Binary Tree from Preorder and Inorder Traversal",
      "relation": "similar_to",
      "pattern": "slot counting"
    },
    {
      "number": 449,
      "title": "Serialize and Deserialize BST",
      "relation": "similar_to",
      "pattern": "slot counting"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Degree",
      "text": "For n-ary trees each value adds n slots."
    },
    {
      "name": "Build",
      "text": "Construct the tree while consuming tokens recursively."
    }
  ],
  "patterns": [
    {
      "name": "Slots count",
      "text": "Start with one slot, a value nets plus one, a hash nets minus one."
    },
    {
      "name": "Zero only at end",
      "text": "The slot count hits zero exactly after the last token."
    }
  ]
};
