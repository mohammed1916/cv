// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "SlidingWindow",
  "pattern": "Letter-count window",
  "templateName": "problem438-find-all-anagrams-in-a-string",
  "title": "Find All Anagrams in String",
  "similarProblems": [
    {
      "number": 567,
      "title": "Permutation in String",
      "relation": "similar_to",
      "pattern": "fixed window letter counts"
    },
    {
      "number": 76,
      "title": "Minimum Window Substring",
      "relation": "similar_to",
      "pattern": "window with count targets"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "compare letter counts"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Match counter",
      "text": "Track the number of matched letters to avoid comparing tables."
    },
    {
      "name": "First match",
      "text": "Stop at the first match for the permutation variant."
    }
  ],
  "patterns": [
    {
      "name": "Add right, drop left",
      "text": "Update counts as the window slides."
    },
    {
      "name": "Equal counts",
      "text": "Two windows are anagrams when counts match."
    }
  ]
};
