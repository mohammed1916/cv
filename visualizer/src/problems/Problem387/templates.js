// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Count then scan",
  "templateName": "problem387-first-unique-character-in-a-string",
  "title": "First Unique Character in String",
  "similarProblems": [
    {
      "number": 383,
      "title": "Ransom Note",
      "relation": "similar_to",
      "pattern": "count letters in a table"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "compare letter counts"
    },
    {
      "number": 451,
      "title": "Sort Characters By Frequency",
      "relation": "similar_to",
      "pattern": "frequency table first"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Streaming",
      "text": "Store first-seen indexes in a map to solve in one pass of the counts."
    },
    {
      "name": "Larger alphabet",
      "text": "Use a dictionary when characters are not limited to 26."
    }
  ],
  "patterns": [
    {
      "name": "Two passes",
      "text": "Counting and answering are separate passes over the string."
    },
    {
      "name": "Order from the scan",
      "text": "The scan, not the table, supplies the leftmost answer."
    }
  ]
};
