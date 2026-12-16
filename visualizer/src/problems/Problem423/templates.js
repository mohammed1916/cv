// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Unique-letter elimination",
  "templateName": "problem423-reconstruct-original-digits-from-english",
  "title": "Reconstruct Original Digits from English",
  "similarProblems": [
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "compare letter counts"
    },
    {
      "number": 451,
      "title": "Sort Characters By Frequency",
      "relation": "similar_to",
      "pattern": "frequency counting"
    },
    {
      "number": 387,
      "title": "First Unique Character in a String",
      "relation": "similar_to",
      "pattern": "find unique letters"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Other language",
      "text": "Rebuild the unique-letter table for the new words."
    },
    {
      "name": "Output order",
      "text": "Sort the digits at the end for the canonical output."
    }
  ],
  "patterns": [
    {
      "name": "Unique letter first",
      "text": "Handle digits with a unique letter, then the ones that become unique."
    },
    {
      "name": "Subtract counts",
      "text": "Remove the letters of each identified word."
    }
  ]
};
