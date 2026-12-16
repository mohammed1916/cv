// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Simulation",
  "pattern": "In-place state encoding",
  "templateName": "game-of-life",
  "title": "Game of Life",
  "similarProblems": [
    {
      "number": 73,
      "title": "Set Matrix Zeroes",
      "relation": "similar_to",
      "pattern": "in-place state encoding"
    },
    {
      "number": 54,
      "title": "Spiral Matrix",
      "relation": "similar_to",
      "pattern": "in-place state encoding"
    },
    {
      "number": 48,
      "title": "Rotate Image",
      "relation": "similar_to",
      "pattern": "in-place state encoding"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Rule table",
      "text": "Change the birth and survival counts to model another cellular automaton."
    },
    {
      "name": "Wrapping edges",
      "text": "Use modular indexes to make the board wrap around."
    }
  ],
  "patterns": [
    {
      "name": "Encode old and new",
      "text": "Store both the old and new state in one cell value so updates do not disturb neighbours."
    },
    {
      "name": "Neighbour offsets",
      "text": "Loop over a fixed list of eight offsets with bounds checks."
    }
  ]
};
