// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Pointer per prime",
  "templateName": "super-ugly-number",
  "title": "Super Ugly Number",
  "similarProblems": [
    {
      "number": 264,
      "title": "Ugly Number II",
      "relation": "similar_to",
      "pattern": "pointer per prime"
    },
    {
      "number": 263,
      "title": "Ugly Number",
      "relation": "similar_to",
      "pattern": "pointer per prime"
    },
    {
      "number": 1201,
      "title": "Ugly Number III",
      "relation": "similar_to",
      "pattern": "pointer per prime"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Prime set",
      "text": "Change the primes to define another ugly sequence."
    },
    {
      "name": "Heap version",
      "text": "A min heap with a seen set gives the same result."
    }
  ],
  "patterns": [
    {
      "name": "Merge sorted streams",
      "text": "Each prime generates a sorted stream of multiples."
    },
    {
      "name": "Advance all equal",
      "text": "Move every pointer that produced the minimum to skip duplicates."
    }
  ]
};
