// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Split and lookup reversed",
  "templateName": "palindrome-pairs",
  "title": "Palindrome Pairs",
  "similarProblems": [
    {
      "number": 5,
      "title": "Longest Palindromic Substring",
      "relation": "similar_to",
      "pattern": "split and lookup reversed"
    },
    {
      "number": 214,
      "title": "Shortest Palindrome",
      "relation": "similar_to",
      "pattern": "split and lookup reversed"
    },
    {
      "number": 647,
      "title": "Palindromic Substrings",
      "relation": "similar_to",
      "pattern": "split and lookup reversed"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Lookup structure",
      "text": "Use a trie of reversed words for faster lookup."
    },
    {
      "name": "Duplicates",
      "text": "Handle words that are their own reverse carefully."
    }
  ],
  "patterns": [
    {
      "name": "Palindromic half",
      "text": "If a prefix is a palindrome, the reversed suffix completes a pair."
    },
    {
      "name": "Dictionary of reversed words",
      "text": "A map from word to index makes each lookup constant."
    }
  ]
};
