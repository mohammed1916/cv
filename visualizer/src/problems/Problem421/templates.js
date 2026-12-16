// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Trie",
  "pattern": "Binary trie",
  "templateName": "problem421-maximum-xor-of-two-numbers-in-an-array",
  "title": "Maximum XOR of Two Numbers in Array",
  "similarProblems": [
    {
      "number": 1707,
      "title": "Maximum XOR With an Element From Array",
      "relation": "variation_of",
      "pattern": "same trie with a limit"
    },
    {
      "number": 208,
      "title": "Implement Trie (Prefix Tree)",
      "relation": "similar_to",
      "pattern": "trie structure"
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
      "name": "Prefix set",
      "text": "Replace the trie with a set of prefixes per bit level."
    },
    {
      "name": "Limit",
      "text": "Add a constraint by sorting queries and inserting in order."
    }
  ],
  "patterns": [
    {
      "name": "Greedy per bit",
      "text": "At each bit, take the opposite child if it exists."
    },
    {
      "name": "Insert then query",
      "text": "Build the trie from all numbers, then query each."
    }
  ]
};
