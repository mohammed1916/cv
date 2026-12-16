// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Bit Manipulation",
  "pattern": "Letter bitmask",
  "templateName": "maximum-product-of-word-lengths",
  "title": "Maximum Product of Word Lengths",
  "similarProblems": [
    {
      "number": 191,
      "title": "Number of 1 Bits",
      "relation": "similar_to",
      "pattern": "letter bitmask"
    },
    {
      "number": 338,
      "title": "Counting Bits",
      "relation": "similar_to",
      "pattern": "letter bitmask"
    },
    {
      "number": 136,
      "title": "Single Number",
      "relation": "similar_to",
      "pattern": "letter bitmask"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Alphabet",
      "text": "Use a wider integer or a set for bigger alphabets."
    },
    {
      "name": "Product",
      "text": "Change the score from length product to length sum."
    }
  ],
  "patterns": [
    {
      "name": "Mask per word",
      "text": "One bit per letter makes the disjoint test a single and."
    },
    {
      "name": "Keep best per mask",
      "text": "Equal masks need only the longest word."
    }
  ]
};
