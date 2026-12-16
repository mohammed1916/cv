// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "DFS with skip table",
  "templateName": "android-unlock-patterns",
  "title": "Android Unlock Patterns",
  "similarProblems": [
    {
      "number": 46,
      "title": "Permutations",
      "relation": "similar_to",
      "pattern": "dfs with skip table"
    },
    {
      "number": 79,
      "title": "Word Search",
      "relation": "similar_to",
      "pattern": "dfs with skip table"
    },
    {
      "number": 980,
      "title": "Unique Paths III",
      "relation": "similar_to",
      "pattern": "dfs with skip table"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Keypad",
      "text": "Change the keypad size and skip table."
    },
    {
      "name": "Symmetry",
      "text": "Count corners and edges once then multiply."
    }
  ],
  "patterns": [
    {
      "name": "Skip table",
      "text": "A table gives the middle key for each far jump."
    },
    {
      "name": "Visited set",
      "text": "Track used keys during the path."
    }
  ]
};
