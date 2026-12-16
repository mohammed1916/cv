// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Heap",
  "pattern": "Frontier heap",
  "templateName": "problem373-find-k-pairs-with-smallest-sums",
  "title": "Find K Pairs with Smallest Sums",
  "similarProblems": [
    {
      "number": 378,
      "title": "Kth Smallest Element in a Sorted Matrix",
      "relation": "similar_to",
      "pattern": "same frontier heap over sorted rows"
    },
    {
      "number": 23,
      "title": "Merge k Sorted Lists",
      "relation": "similar_to",
      "pattern": "pop the smallest head, push its successor"
    },
    {
      "number": 264,
      "title": "Ugly Number II",
      "relation": "similar_to",
      "pattern": "grow the answer one smallest candidate at a time"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Seed the heap",
      "text": "Seed with the first pair of each row or only the first row, depending on how large k is."
    },
    {
      "name": "Tie order",
      "text": "Break equal sums by index so the output order is stable."
    }
  ],
  "patterns": [
    {
      "name": "Lazy frontier",
      "text": "Only the neighbours of popped pairs enter the heap, so it stays small."
    },
    {
      "name": "Sorted order gives monotone neighbours",
      "text": "Moving right in either list never lowers the sum."
    }
  ]
};
