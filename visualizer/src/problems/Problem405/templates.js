// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BitManipulation",
  "pattern": "Nibble extraction",
  "templateName": "problem405-convert-a-number-to-hexadecimal",
  "title": "Convert Number to Hex",
  "similarProblems": [
    {
      "number": 168,
      "title": "Excel Sheet Column Title",
      "relation": "similar_to",
      "pattern": "repeated base conversion"
    },
    {
      "number": 504,
      "title": "Base 7",
      "relation": "similar_to",
      "pattern": "repeated base conversion"
    },
    {
      "number": 190,
      "title": "Reverse Bits",
      "relation": "similar_to",
      "pattern": "bit-level manipulation"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Other bases",
      "text": "Change the mask and shift to convert to octal or binary."
    },
    {
      "name": "Negatives",
      "text": "Add 2^32 to negatives, or use a logical shift."
    }
  ],
  "patterns": [
    {
      "name": "Group bits",
      "text": "Four bits make one hex digit."
    },
    {
      "name": "Reverse at the end",
      "text": "Digits come out lowest first and must be reversed."
    }
  ]
};
