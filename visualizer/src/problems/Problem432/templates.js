// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": null,
  "pattern": "Count buckets",
  "templateName": "problem432-problem432",
  "similarProblems": [
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "similar_to",
      "pattern": "hash map plus linked list"
    },
    {
      "number": 460,
      "title": "LFU Cache",
      "relation": "similar_to",
      "pattern": "frequency buckets"
    },
    {
      "number": 380,
      "title": "Insert Delete GetRandom O(1)",
      "relation": "similar_to",
      "pattern": "design with constant-time updates"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Bucket list",
      "text": "Use a doubly linked list of buckets ordered by count."
    },
    {
      "name": "Delete at zero",
      "text": "Remove a key and its empty bucket when its count reaches zero."
    }
  ],
  "patterns": [
    {
      "name": "Neighbouring buckets",
      "text": "A key moves only to the bucket one count away."
    },
    {
      "name": "Ends give max and min",
      "text": "The two ends of the bucket list are the answers."
    }
  ]
};
