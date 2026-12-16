// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Last-seen map",
  "templateName": "logger-rate-limiter",
  "title": "Logger Rate Limiter",
  "similarProblems": [
    {
      "number": 933,
      "title": "Number of Recent Calls",
      "relation": "similar_to",
      "pattern": "last-seen map"
    },
    {
      "number": 362,
      "title": "Design Hit Counter",
      "relation": "similar_to",
      "pattern": "last-seen map"
    },
    {
      "number": 346,
      "title": "Moving Average from Data Stream",
      "relation": "similar_to",
      "pattern": "last-seen map"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Memory",
      "text": "Delete old keys with a queue to keep memory bounded."
    },
    {
      "name": "Policy",
      "text": "Count requests per window instead of one per message."
    }
  ],
  "patterns": [
    {
      "name": "Timestamp compare",
      "text": "Allow when time minus last time reaches the threshold."
    },
    {
      "name": "Update only on allow",
      "text": "Refresh the stored time only when the message is printed."
    }
  ]
};
