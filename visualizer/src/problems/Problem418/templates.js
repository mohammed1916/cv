// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Simulation",
  "pattern": "Word wrap cursor",
  "templateName": "problem418-sentence-screen-fitting",
  "title": "Sentence Screen Fitting",
  "similarProblems": [
    {
      "number": 68,
      "title": "Text Justification",
      "relation": "similar_to",
      "pattern": "pack words into lines"
    },
    {
      "number": 1592,
      "title": "Rearrange Spaces Between Words",
      "relation": "similar_to",
      "pattern": "word and space layout"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Jump table",
      "text": "Cache the start word per row for fast repeated rows."
    },
    {
      "name": "Join string",
      "text": "Treat the sentence as one string with trailing space and move a pointer."
    }
  ],
  "patterns": [
    {
      "name": "Pointer over cycled text",
      "text": "Advance through the joined sentence modulo its length."
    },
    {
      "name": "Backtrack at the break",
      "text": "Step back to the previous space when a word is cut."
    }
  ]
};
