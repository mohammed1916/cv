// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Two Pointers",
  "pattern": "Swap from both ends",
  "templateName": "reverse-string",
  "title": "Reverse String",
  "similarProblems": [
    {
      "number": 345,
      "title": "Reverse Vowels of a String",
      "relation": "similar_to",
      "pattern": "swap from both ends"
    },
    {
      "number": 541,
      "title": "Reverse String II",
      "relation": "similar_to",
      "pattern": "swap from both ends"
    },
    {
      "number": 125,
      "title": "Valid Palindrome",
      "relation": "similar_to",
      "pattern": "swap from both ends"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Subset",
      "text": "Swap only items that pass a test to reverse a subset."
    },
    {
      "name": "Chunks",
      "text": "Reverse blocks of k for the chunked variant."
    }
  ],
  "patterns": [
    {
      "name": "Converging pointers",
      "text": "Left and right move toward the middle."
    },
    {
      "name": "Stop at crossing",
      "text": "The loop ends when the pointers meet."
    }
  ]
};
