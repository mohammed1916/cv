// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "String",
  "pattern": "Cycle detection in repetitions",
  "templateName": "problem466-count-the-repetitions",
  "title": "Count The Repetitions",
  "similarProblems": [
    {
      "number": 392,
      "title": "Is Subsequence",
      "relation": "similar_to",
      "pattern": "subsequence matching"
    },
    {
      "number": 686,
      "title": "Repeated String Match",
      "relation": "similar_to",
      "pattern": "repeated string reasoning"
    },
    {
      "number": 28,
      "title": "Find the Index of the First Occurrence in a String",
      "relation": "similar_to",
      "pattern": "string matching"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Cycle skip",
      "text": "Use the repeating state to skip whole cycles."
    },
    {
      "name": "Simulation",
      "text": "Simulate directly for small n1."
    }
  ],
  "patterns": [
    {
      "name": "State is the s2 index",
      "text": "After each s1 copy the s2 position decides the future."
    },
    {
      "name": "Skip cycles",
      "text": "Jump by whole cycles to handle huge n1."
    }
  ]
};
