// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Array",
  "pattern": "Index marking",
  "templateName": "problem448-find-all-numbers-disappeared-in-an-array",
  "title": "Find All Numbers Disappeared in Array",
  "similarProblems": [
    {
      "number": 442,
      "title": "Find All Duplicates in an Array",
      "relation": "similar_to",
      "pattern": "sign marking by value"
    },
    {
      "number": 287,
      "title": "Find the Duplicate Number",
      "relation": "similar_to",
      "pattern": "find repeats in 1..n"
    },
    {
      "number": 41,
      "title": "First Missing Positive",
      "relation": "similar_to",
      "pattern": "use the array as a table"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Cyclic placement",
      "text": "Place each value at its index by swapping instead of marking."
    },
    {
      "name": "Extra space",
      "text": "A set also works if extra space is allowed."
    }
  ],
  "patterns": [
    {
      "name": "Array as a hash",
      "text": "The array itself records presence."
    },
    {
      "name": "Second pass",
      "text": "A final pass collects the positions still positive."
    }
  ]
};
