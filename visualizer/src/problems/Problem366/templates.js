// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Group by height",
  "templateName": "find-leaves-of-binary-tree",
  "title": "Find Leaves of Binary Tree",
  "similarProblems": [
    {
      "number": 104,
      "title": "Maximum Depth of Binary Tree",
      "relation": "similar_to",
      "pattern": "group by height"
    },
    {
      "number": 110,
      "title": "Balanced Binary Tree",
      "relation": "similar_to",
      "pattern": "group by height"
    },
    {
      "number": 543,
      "title": "Diameter of Binary Tree",
      "relation": "similar_to",
      "pattern": "group by height"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Direction",
      "text": "Group by depth instead of height for a top-down variant."
    },
    {
      "name": "Removal",
      "text": "Actually delete leaves for the simulation version."
    }
  ],
  "patterns": [
    {
      "name": "Height from the leaves",
      "text": "A leaf has height zero, a parent is one more than its taller child."
    },
    {
      "name": "Bucket per height",
      "text": "Append a node to the list of its height."
    }
  ]
};
