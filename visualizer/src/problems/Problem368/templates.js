// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Sort then divisibility chain",
  "templateName": "largest-divisible-subset",
  "title": "Largest Divisible Subset",
  "similarProblems": [
    {
      "number": 300,
      "title": "Longest Increasing Subsequence",
      "relation": "similar_to",
      "pattern": "sort then divisibility chain"
    },
    {
      "number": 673,
      "title": "Number of Longest Increasing Subsequence",
      "relation": "similar_to",
      "pattern": "sort then divisibility chain"
    },
    {
      "number": 1048,
      "title": "Longest String Chain",
      "relation": "similar_to",
      "pattern": "sort then divisibility chain"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Relation",
      "text": "Replace divisibility with another transitive relation."
    },
    {
      "name": "Output",
      "text": "Return the length only by skipping the parent array."
    }
  ],
  "patterns": [
    {
      "name": "Sorted order",
      "text": "After sorting, checking only the last element of a chain is enough."
    },
    {
      "name": "Parent pointers",
      "text": "Store the previous index to rebuild the subset."
    }
  ]
};
