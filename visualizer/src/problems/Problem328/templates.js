// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Linked List",
  "pattern": "Two chains then join",
  "templateName": "odd-even-linked-list",
  "title": "Odd Even Linked List",
  "similarProblems": [
    {
      "number": 86,
      "title": "Partition List",
      "relation": "similar_to",
      "pattern": "two chains then join"
    },
    {
      "number": 143,
      "title": "Reorder List",
      "relation": "similar_to",
      "pattern": "two chains then join"
    },
    {
      "number": 206,
      "title": "Reverse Linked List",
      "relation": "similar_to",
      "pattern": "two chains then join"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Position or value",
      "text": "Group by value parity by changing the test."
    },
    {
      "name": "More groups",
      "text": "Use k chains to split by index modulo k."
    }
  ],
  "patterns": [
    {
      "name": "Saved even head",
      "text": "Remember the even head to attach after the odd tail."
    },
    {
      "name": "Alternate relinking",
      "text": "Each node points two steps ahead."
    }
  ]
};
