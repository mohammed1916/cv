// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Sliding Window",
  "pattern": "Window with count map",
  "templateName": "longest-substring-with-at-most-k-distinct-characters",
  "title": "Longest Substring with At Most K Distinct Characters",
  "similarProblems": [
    {
      "number": 159,
      "title": "Longest Substring with At Most Two Distinct Characters",
      "relation": "similar_to",
      "pattern": "window with count map"
    },
    {
      "number": 3,
      "title": "Longest Substring Without Repeating Characters",
      "relation": "similar_to",
      "pattern": "window with count map"
    },
    {
      "number": 904,
      "title": "Fruit Into Baskets",
      "relation": "similar_to",
      "pattern": "window with count map"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Limit",
      "text": "Change k to change the allowed variety."
    },
    {
      "name": "Counting",
      "text": "Count windows instead of finding the longest."
    }
  ],
  "patterns": [
    {
      "name": "Count map",
      "text": "Track how many of each letter are in the window."
    },
    {
      "name": "Shrink when over",
      "text": "Move the left edge until the distinct count is back within k."
    }
  ]
};
