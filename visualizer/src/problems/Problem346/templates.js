// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Queue",
  "pattern": "Queue with running sum",
  "templateName": "moving-average-from-data-stream",
  "title": "Moving Average from Data Stream",
  "similarProblems": [
    {
      "number": 239,
      "title": "Sliding Window Maximum",
      "relation": "similar_to",
      "pattern": "queue with running sum"
    },
    {
      "number": 643,
      "title": "Maximum Average Subarray I",
      "relation": "similar_to",
      "pattern": "queue with running sum"
    },
    {
      "number": 933,
      "title": "Number of Recent Calls",
      "relation": "similar_to",
      "pattern": "queue with running sum"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Statistic",
      "text": "Use a monotonic deque for max instead of average."
    },
    {
      "name": "Window",
      "text": "Switch from count to time-based windows."
    }
  ],
  "patterns": [
    {
      "name": "Add and subtract",
      "text": "Update the sum by adding the new value and removing the old."
    },
    {
      "name": "Fixed capacity",
      "text": "The queue never holds more than the window size."
    }
  ]
};
