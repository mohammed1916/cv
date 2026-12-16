// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Bit Manipulation",
  "pattern": "Power of two plus mask",
  "templateName": "power-of-four",
  "title": "Power of Four",
  "similarProblems": [
    {
      "number": 231,
      "title": "Power of Two",
      "relation": "similar_to",
      "pattern": "power of two plus mask"
    },
    {
      "number": 326,
      "title": "Power of Three",
      "relation": "similar_to",
      "pattern": "power of two plus mask"
    },
    {
      "number": 191,
      "title": "Number of 1 Bits",
      "relation": "similar_to",
      "pattern": "power of two plus mask"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Base",
      "text": "Another power of two base needs another mask."
    },
    {
      "name": "Loop",
      "text": "Divide by four repeatedly instead of using bits."
    }
  ],
  "patterns": [
    {
      "name": "Single bit",
      "text": "A power of two has exactly one set bit."
    },
    {
      "name": "Even position mask",
      "text": "A mask of alternating bits keeps only powers of four."
    }
  ]
};
