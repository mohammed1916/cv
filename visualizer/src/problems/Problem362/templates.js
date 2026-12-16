// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Queue of recent timestamps",
  "templateName": "design-hit-counter",
  "title": "Design Hit Counter",
  "similarProblems": [
    {
      "number": 933,
      "title": "Number of Recent Calls",
      "relation": "similar_to",
      "pattern": "queue of recent timestamps"
    },
    {
      "number": 346,
      "title": "Moving Average from Data Stream",
      "relation": "similar_to",
      "pattern": "queue of recent timestamps"
    },
    {
      "number": 981,
      "title": "Time Based Key-Value Store",
      "relation": "similar_to",
      "pattern": "queue of recent timestamps"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Window length",
      "text": "Change the length of the time window."
    },
    {
      "name": "Heavy traffic",
      "text": "Use bucketed counts per second for large volume."
    }
  ],
  "patterns": [
    {
      "name": "Expire from front",
      "text": "Old timestamps sit at the front of the queue."
    },
    {
      "name": "Fixed buckets",
      "text": "A circular array of 300 counters replaces the queue."
    }
  ]
};
