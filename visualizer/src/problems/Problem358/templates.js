// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Heap",
  "pattern": "Max heap with cooldown queue",
  "templateName": "rearrange-string-k-distance-apart",
  "title": "Rearrange String k Distance Apart",
  "similarProblems": [
    {
      "number": 767,
      "title": "Reorganize String",
      "relation": "similar_to",
      "pattern": "max heap with cooldown queue"
    },
    {
      "number": 621,
      "title": "Task Scheduler",
      "relation": "similar_to",
      "pattern": "max heap with cooldown queue"
    },
    {
      "number": 1405,
      "title": "Longest Happy String",
      "relation": "similar_to",
      "pattern": "max heap with cooldown queue"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Gap",
      "text": "Change k to change the required spacing."
    },
    {
      "name": "Order",
      "text": "Return any valid arrangement or the lexicographically smallest."
    }
  ],
  "patterns": [
    {
      "name": "Frequency heap",
      "text": "The most frequent letter is the hardest to place, so place it first."
    },
    {
      "name": "Cooldown queue",
      "text": "Used letters wait k steps before returning."
    }
  ]
};
