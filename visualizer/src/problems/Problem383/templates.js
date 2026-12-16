// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Letter budget",
  "templateName": "problem383-ransom-note",
  "title": "Ransom Note",
  "similarProblems": [
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "compare letter counts"
    },
    {
      "number": 387,
      "title": "First Unique Character in a String",
      "relation": "similar_to",
      "pattern": "count letters in a table"
    },
    {
      "number": 1160,
      "title": "Find Words That Can Be Formed by Characters",
      "relation": "similar_to",
      "pattern": "spend letters from a shared budget"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Case or symbols",
      "text": "Use a dictionary instead of 26 slots when characters are not limited."
    },
    {
      "name": "Single use",
      "text": "Each magazine letter can be spent only once, so decrement on use."
    }
  ],
  "patterns": [
    {
      "name": "Count then spend",
      "text": "Build counts from the supply, then subtract demands."
    },
    {
      "name": "Early failure",
      "text": "Stop as soon as a count goes below zero."
    }
  ]
};
