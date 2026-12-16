// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BitManipulation",
  "pattern": "XOR and count bits",
  "templateName": "problem461-hamming-distance",
  "title": "Hamming Distance",
  "similarProblems": [
    {
      "number": 191,
      "title": "Number of 1 Bits",
      "relation": "similar_to",
      "pattern": "count set bits"
    },
    {
      "number": 477,
      "title": "Total Hamming Distance",
      "relation": "variation_of",
      "pattern": "sum over all pairs"
    },
    {
      "number": 136,
      "title": "Single Number",
      "relation": "similar_to",
      "pattern": "XOR reasoning"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Kernighan loop",
      "text": "Clear the lowest set bit each step."
    },
    {
      "name": "Many numbers",
      "text": "Count per bit position instead of per pair."
    }
  ],
  "patterns": [
    {
      "name": "XOR marks differences",
      "text": "A bit is 1 exactly where the inputs differ."
    },
    {
      "name": "Popcount",
      "text": "Count the ones of the XOR result."
    }
  ]
};
