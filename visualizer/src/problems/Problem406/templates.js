// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Greedy",
  "pattern": "Sort then insert",
  "templateName": "problem406-queue-reconstruction-by-height",
  "title": "Queue Reconstruction by Height",
  "similarProblems": [
    {
      "number": 135,
      "title": "Candy",
      "relation": "similar_to",
      "pattern": "greedy with a sorted order"
    },
    {
      "number": 455,
      "title": "Assign Cookies",
      "relation": "similar_to",
      "pattern": "greedy after sorting"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Shorter first",
      "text": "Sort shortest first and place into the k-th empty slot instead."
    },
    {
      "name": "Data structure",
      "text": "A tree-based list speeds up the middle inserts."
    }
  ],
  "patterns": [
    {
      "name": "Order matters",
      "text": "Taller people are unaffected by shorter ones inserted later."
    },
    {
      "name": "Insert at k",
      "text": "The index equals the count of people ahead who are taller."
    }
  ]
};
