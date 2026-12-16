// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Count map intersection",
  "templateName": "intersection-of-two-arrays-ii",
  "title": "Intersection of Two Arrays II",
  "similarProblems": [
    {
      "number": 349,
      "title": "Intersection of Two Arrays",
      "relation": "similar_to",
      "pattern": "count map intersection"
    },
    {
      "number": 1002,
      "title": "Find Common Characters",
      "relation": "similar_to",
      "pattern": "count map intersection"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "count map intersection"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Sorted input",
      "text": "Use two pointers when both arrays are sorted."
    },
    {
      "name": "Memory",
      "text": "Count the smaller array to save space."
    }
  ],
  "patterns": [
    {
      "name": "Spend a count",
      "text": "Decrement the count each time a match is used."
    },
    {
      "name": "Minimum of counts",
      "text": "A value appears min of its two counts times."
    }
  ]
};
