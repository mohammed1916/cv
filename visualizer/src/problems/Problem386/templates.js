// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DFS",
  "pattern": "Prefix-order digits",
  "templateName": "problem386-lexicographical-numbers",
  "title": "Lexicographical Numbers",
  "similarProblems": [
    {
      "number": 440,
      "title": "K-th Smallest in Lexicographical Order",
      "relation": "similar_to",
      "pattern": "same implicit digit tree"
    },
    {
      "number": 17,
      "title": "Letter Combinations of a Phone Number",
      "relation": "similar_to",
      "pattern": "depth-first walk of choices"
    },
    {
      "number": 78,
      "title": "Subsets",
      "relation": "similar_to",
      "pattern": "preorder enumeration"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Skip to k",
      "text": "Count subtree sizes to jump straight to the kth number."
    },
    {
      "name": "Different base",
      "text": "Replace ten with another base for other digit trees."
    }
  ],
  "patterns": [
    {
      "name": "Implicit tree",
      "text": "Each number has children x10 to x10+9 without storing a tree."
    },
    {
      "name": "Backtrack on overflow",
      "text": "When the next step exceeds n, divide by ten and move sideways."
    }
  ]
};
