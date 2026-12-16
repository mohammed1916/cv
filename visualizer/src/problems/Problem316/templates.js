// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Stack",
  "pattern": "Monotonic stack with last index",
  "templateName": "remove-duplicate-letters",
  "title": "Remove Duplicate Letters",
  "similarProblems": [
    {
      "number": 402,
      "title": "Remove K Digits",
      "relation": "similar_to",
      "pattern": "monotonic stack with last index"
    },
    {
      "number": 1081,
      "title": "Smallest Subsequence of Distinct Characters",
      "relation": "similar_to",
      "pattern": "monotonic stack with last index"
    },
    {
      "number": 496,
      "title": "Next Greater Element I",
      "relation": "similar_to",
      "pattern": "monotonic stack with last index"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Removal count",
      "text": "Replace the last-occurrence test with a removal budget for k deletions."
    },
    {
      "name": "Case",
      "text": "Compare by the required alphabet order."
    }
  ],
  "patterns": [
    {
      "name": "Last occurrence",
      "text": "A larger letter may be popped only if it appears later."
    },
    {
      "name": "In-stack set",
      "text": "Skip a letter already on the stack."
    }
  ]
};
