// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "LinkedList",
  "pattern": "Splice children",
  "templateName": "problem430-flatten-a-multilevel-doubly-linked-list",
  "title": "Flatten a Multilevel Doubly Linked List",
  "similarProblems": [
    {
      "number": 114,
      "title": "Flatten Binary Tree to Linked List",
      "relation": "similar_to",
      "pattern": "flatten into a list in place"
    },
    {
      "number": 138,
      "title": "Copy List with Random Pointer",
      "relation": "similar_to",
      "pattern": "handle extra pointers in a list"
    },
    {
      "number": 21,
      "title": "Merge Two Sorted Lists",
      "relation": "similar_to",
      "pattern": "splice lists together"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Stack version",
      "text": "Use a stack to hold the saved next node."
    },
    {
      "name": "Recursive version",
      "text": "Return the tail from each recursive flatten."
    }
  ],
  "patterns": [
    {
      "name": "Find the tail",
      "text": "Walk the child list to its tail before relinking."
    },
    {
      "name": "Fix both links",
      "text": "Update prev and next on both sides of the splice."
    }
  ]
};
