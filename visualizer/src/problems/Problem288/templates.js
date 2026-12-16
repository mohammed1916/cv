// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Abbreviation to words map",
  "templateName": "unique-word-abbreviation",
  "title": "Unique Word Abbreviation",
  "similarProblems": [
    {
      "number": 408,
      "title": "Valid Word Abbreviation",
      "relation": "similar_to",
      "pattern": "abbreviation to words map"
    },
    {
      "number": 208,
      "title": "Implement Trie (Prefix Tree)",
      "relation": "similar_to",
      "pattern": "abbreviation to words map"
    },
    {
      "number": 211,
      "title": "Design Add and Search Words Data Structure",
      "relation": "similar_to",
      "pattern": "abbreviation to words map"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Abbreviation rule",
      "text": "Change how the short form is built, such as keeping two end letters."
    },
    {
      "name": "Collision rule",
      "text": "Store a set or a count per abbreviation to answer different uniqueness questions."
    }
  ],
  "patterns": [
    {
      "name": "Group by key",
      "text": "Map each derived key to the set of words that produce it."
    },
    {
      "name": "Set size test",
      "text": "One distinct word per key means unique."
    }
  ]
};
