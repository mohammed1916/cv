// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Set intersection",
  "templateName": "intersection-of-two-arrays",
  "title": "Intersection of Two Arrays",
  "similarProblems": [
    {
      "number": 350,
      "title": "Intersection of Two Arrays II",
      "relation": "similar_to",
      "pattern": "set intersection"
    },
    {
      "number": 217,
      "title": "Contains Duplicate",
      "relation": "similar_to",
      "pattern": "set intersection"
    },
    {
      "number": 1002,
      "title": "Find Common Characters",
      "relation": "similar_to",
      "pattern": "set intersection"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Sorted input",
      "text": "Use two pointers when both arrays are sorted."
    },
    {
      "name": "Counts",
      "text": "Keep counts to keep repeats."
    }
  ],
  "patterns": [
    {
      "name": "Set membership",
      "text": "A set makes each check constant time."
    },
    {
      "name": "Smaller set",
      "text": "Build the set from the smaller array."
    }
  ]
};
