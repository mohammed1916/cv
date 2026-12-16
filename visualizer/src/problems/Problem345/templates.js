// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Two Pointers",
  "pattern": "Skip then swap",
  "templateName": "reverse-vowels-of-a-string",
  "title": "Reverse Vowels of a String",
  "similarProblems": [
    {
      "number": 344,
      "title": "Reverse String",
      "relation": "similar_to",
      "pattern": "skip then swap"
    },
    {
      "number": 125,
      "title": "Valid Palindrome",
      "relation": "similar_to",
      "pattern": "skip then swap"
    },
    {
      "number": 541,
      "title": "Reverse String II",
      "relation": "similar_to",
      "pattern": "skip then swap"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Test",
      "text": "Swap another class of characters by changing the test."
    },
    {
      "name": "Case",
      "text": "Keep case-insensitive vowel matching."
    }
  ],
  "patterns": [
    {
      "name": "Skip until match",
      "text": "Each pointer skips non-vowels before swapping."
    },
    {
      "name": "Vowel set",
      "text": "A small set makes the test constant time."
    }
  ]
};
