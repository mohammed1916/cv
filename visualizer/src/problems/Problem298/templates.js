// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Tree",
  "pattern": "Top-down run length",
  "templateName": "binary-tree-longest-consecutive-sequence",
  "title": "Binary Tree Longest Consecutive Sequence",
  "similarProblems": [
    {
      "number": 549,
      "title": "Binary Tree Longest Consecutive Sequence II",
      "relation": "similar_to",
      "pattern": "top-down run length"
    },
    {
      "number": 124,
      "title": "Binary Tree Maximum Path Sum",
      "relation": "similar_to",
      "pattern": "top-down run length"
    },
    {
      "number": 128,
      "title": "Longest Consecutive Sequence",
      "relation": "similar_to",
      "pattern": "top-down run length"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Path direction",
      "text": "Allow paths that go up then down by combining child results."
    },
    {
      "name": "Step rule",
      "text": "Change the difference to count falling or alternating values."
    }
  ],
  "patterns": [
    {
      "name": "Carry state down",
      "text": "The parent value and run length travel as arguments."
    },
    {
      "name": "Reset on break",
      "text": "When the next value is not parent plus one, the run restarts at one."
    }
  ]
};
