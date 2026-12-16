// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Two Pointers",
  "pattern": "Write pointer compaction",
  "templateName": "move-zeroes",
  "title": "Move Zeroes",
  "similarProblems": [
    {
      "number": 27,
      "title": "Remove Element",
      "relation": "similar_to",
      "pattern": "write pointer compaction"
    },
    {
      "number": 26,
      "title": "Remove Duplicates from Sorted Array",
      "relation": "similar_to",
      "pattern": "write pointer compaction"
    },
    {
      "number": 75,
      "title": "Sort Colors",
      "relation": "similar_to",
      "pattern": "write pointer compaction"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Keep condition",
      "text": "Change the test on each value to move a different kind of value to the back."
    },
    {
      "name": "Stable or not",
      "text": "Swap for stable order, or overwrite then fill the tail for fewer writes."
    }
  ],
  "patterns": [
    {
      "name": "Read and write pointers",
      "text": "One pointer reads every value, the other marks the next free slot."
    },
    {
      "name": "In-place partition",
      "text": "Everything before the write pointer is already in its final place."
    }
  ]
};
