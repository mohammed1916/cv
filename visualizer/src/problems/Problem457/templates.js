// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "TwoPointers",
  "pattern": "Cycle detection",
  "templateName": "problem457-circular-array-loop",
  "title": "Circular Array Loop",
  "similarProblems": [
    {
      "number": 141,
      "title": "Linked List Cycle",
      "relation": "similar_to",
      "pattern": "slow and fast pointers"
    },
    {
      "number": 202,
      "title": "Happy Number",
      "relation": "similar_to",
      "pattern": "cycle detection in a number sequence"
    },
    {
      "number": 287,
      "title": "Find the Duplicate Number",
      "relation": "similar_to",
      "pattern": "cycle in an implicit graph"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Mark visited",
      "text": "Mark dead ends to avoid rechecking them."
    },
    {
      "name": "Direction check",
      "text": "Compare the sign of each step with the starting sign."
    }
  ],
  "patterns": [
    {
      "name": "Functional graph",
      "text": "Each index points to exactly one next index."
    },
    {
      "name": "Wrap with mod",
      "text": "Use modular arithmetic for the circular step."
    }
  ]
};
