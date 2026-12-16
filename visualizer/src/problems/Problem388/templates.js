// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Stack",
  "pattern": "Path depth stack",
  "templateName": "problem388-longest-absolute-file-path",
  "title": "Longest Absolute File Path",
  "similarProblems": [
    {
      "number": 71,
      "title": "Simplify Path",
      "relation": "similar_to",
      "pattern": "stack of path parts"
    },
    {
      "number": 394,
      "title": "Decode String",
      "relation": "similar_to",
      "pattern": "stack over nested structure"
    },
    {
      "number": 609,
      "title": "Find Duplicate File in System",
      "relation": "similar_to",
      "pattern": "parse a text file listing"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Directories only",
      "text": "Skip the file test to find the longest directory path instead."
    },
    {
      "name": "Spaces as indent",
      "text": "Replace tabs with a fixed number of spaces for depth."
    }
  ],
  "patterns": [
    {
      "name": "Length per depth",
      "text": "Keep the path length for each level instead of the strings."
    },
    {
      "name": "Pop on shallower",
      "text": "A shallower line discards deeper entries."
    }
  ]
};
