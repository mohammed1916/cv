// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "TwoPointers",
  "pattern": "Read and write pointers",
  "templateName": "problem443-string-compression",
  "title": "String Compression",
  "similarProblems": [
    {
      "number": 38,
      "title": "Count and Say",
      "relation": "similar_to",
      "pattern": "run-length description of a sequence"
    },
    {
      "number": 271,
      "title": "Encode and Decode Strings",
      "relation": "similar_to",
      "pattern": "encode and decode text"
    },
    {
      "number": 27,
      "title": "Remove Element",
      "relation": "similar_to",
      "pattern": "in-place two pointers"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Digits of length",
      "text": "Write a multi-digit count one digit at a time."
    },
    {
      "name": "Decode",
      "text": "Reverse by reading a letter and its count."
    }
  ],
  "patterns": [
    {
      "name": "Read ahead of write",
      "text": "The write pointer never passes the read pointer."
    },
    {
      "name": "Run detection",
      "text": "Advance a scout pointer while the letter repeats."
    }
  ]
};
