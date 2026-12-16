// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Greedy",
  "pattern": "Interval stabbing",
  "templateName": "problem452-minimum-number-of-arrows-to-burst-balloons",
  "title": "Minimum Number of Arrows to Burst Balloons",
  "similarProblems": [
    {
      "number": 435,
      "title": "Non-overlapping Intervals",
      "relation": "similar_to",
      "pattern": "sort by end and greedy"
    },
    {
      "number": 56,
      "title": "Merge Intervals",
      "relation": "similar_to",
      "pattern": "sort and sweep intervals"
    },
    {
      "number": 253,
      "title": "Meeting Rooms II",
      "relation": "similar_to",
      "pattern": "sort and sweep intervals"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Sort key",
      "text": "Sort by start and shrink the shared end for the other form."
    },
    {
      "name": "Overflow",
      "text": "Compare values, not differences, to avoid overflow."
    }
  ],
  "patterns": [
    {
      "name": "Shoot at the end",
      "text": "The earliest end covers the most balloons."
    },
    {
      "name": "Count new groups",
      "text": "A new arrow begins when a start passes the last end."
    }
  ]
};
