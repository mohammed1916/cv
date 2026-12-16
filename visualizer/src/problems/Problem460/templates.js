// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": null,
  "pattern": "Frequency buckets with recency",
  "templateName": "problem460-lfu-cache",
  "title": "LFU Cache",
  "similarProblems": [
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "variation_of",
      "pattern": "recency only, no frequency"
    },
    {
      "number": 432,
      "title": "All O`one Data Structure",
      "relation": "similar_to",
      "pattern": "frequency buckets"
    },
    {
      "number": 380,
      "title": "Insert Delete GetRandom O(1)",
      "relation": "similar_to",
      "pattern": "constant-time design"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Tie policy",
      "text": "Change the tie-break from oldest to newest in one place."
    },
    {
      "name": "Eviction",
      "text": "Track the minimum frequency so eviction is constant time."
    }
  ],
  "patterns": [
    {
      "name": "Bucket per frequency",
      "text": "Each bucket is an ordered list of keys."
    },
    {
      "name": "Track min frequency",
      "text": "It resets to 1 on every new insert."
    }
  ]
};
