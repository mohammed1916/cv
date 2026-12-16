// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Counters per line",
  "templateName": "design-tic-tac-toe",
  "title": "Design Tic-Tac-Toe",
  "similarProblems": [
    {
      "number": 794,
      "title": "Valid Tic-Tac-Toe State",
      "relation": "similar_to",
      "pattern": "counters per line"
    },
    {
      "number": 1275,
      "title": "Find Winner on a Tic Tac Toe Game",
      "relation": "similar_to",
      "pattern": "counters per line"
    },
    {
      "number": 36,
      "title": "Valid Sudoku",
      "relation": "similar_to",
      "pattern": "counters per line"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Win length",
      "text": "Use counters per window for connect-style games."
    },
    {
      "name": "Players",
      "text": "Add a counter set per extra player."
    }
  ],
  "patterns": [
    {
      "name": "Signed counters",
      "text": "Add one for player one and subtract one for player two."
    },
    {
      "name": "Constant time move",
      "text": "Only a few counters change per move."
    }
  ]
};
