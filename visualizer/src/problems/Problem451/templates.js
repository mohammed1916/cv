// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Count then bucket",
  "templateName": "problem451-sort-characters-by-frequency",
  "title": "Sort Characters By Frequency",
  "similarProblems": [
    {
      "number": 347,
      "title": "Top K Frequent Elements",
      "relation": "similar_to",
      "pattern": "frequency counting and selection"
    },
    {
      "number": 692,
      "title": "Top K Frequent Words",
      "relation": "similar_to",
      "pattern": "frequency sorting"
    },
    {
      "number": 387,
      "title": "First Unique Character in a String",
      "relation": "similar_to",
      "pattern": "frequency table"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Bucket sort",
      "text": "Index buckets by count for linear time."
    },
    {
      "name": "Tie order",
      "text": "Break ties by letter if a stable order is required."
    }
  ],
  "patterns": [
    {
      "name": "Count, sort, expand",
      "text": "Repeat each letter by its count."
    },
    {
      "name": "Bucket by frequency",
      "text": "The count never exceeds the length."
    }
  ]
};
