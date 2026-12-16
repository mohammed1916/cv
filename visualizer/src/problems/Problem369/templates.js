// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Linked List",
  "pattern": "Last non-nine digit",
  "templateName": "plus-one-linked-list",
  "title": "Plus One Linked List",
  "similarProblems": [
    {
      "number": 2,
      "title": "Add Two Numbers",
      "relation": "similar_to",
      "pattern": "last non-nine digit"
    },
    {
      "number": 445,
      "title": "Add Two Numbers II",
      "relation": "similar_to",
      "pattern": "last non-nine digit"
    },
    {
      "number": 66,
      "title": "Plus One",
      "relation": "similar_to",
      "pattern": "last non-nine digit"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Amount",
      "text": "Add a larger number by reversing both lists."
    },
    {
      "name": "Direction",
      "text": "Use recursion to carry from the tail."
    }
  ],
  "patterns": [
    {
      "name": "Sentinel head",
      "text": "A dummy zero head absorbs a final carry."
    },
    {
      "name": "Nine tail",
      "text": "Every nine after the pivot becomes zero."
    }
  ]
};
