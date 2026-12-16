// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "String",
  "pattern": "Word-start count",
  "templateName": "problem434-number-of-segments-in-a-string",
  "title": "Number of Segments in a String",
  "similarProblems": [
    {
      "number": 151,
      "title": "Reverse Words in a String",
      "relation": "similar_to",
      "pattern": "scan words in a string"
    },
    {
      "number": 58,
      "title": "Length of Last Word",
      "relation": "similar_to",
      "pattern": "scan words in a string"
    },
    {
      "number": 557,
      "title": "Reverse Words in a String III",
      "relation": "similar_to",
      "pattern": "scan words in a string"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Other separators",
      "text": "Change the delimiter test to count segments split by commas."
    },
    {
      "name": "Tokens",
      "text": "Use split with filtering for shorter code."
    }
  ],
  "patterns": [
    {
      "name": "Transitions",
      "text": "A segment starts at a transition from space to non-space."
    },
    {
      "name": "One pass",
      "text": "Constant space."
    }
  ]
};
