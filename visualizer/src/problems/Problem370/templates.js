// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Prefix Sum",
  "pattern": "Difference array",
  "templateName": "range-addition",
  "title": "Range Addition",
  "similarProblems": [
    {
      "number": 1109,
      "title": "Corporate Flight Bookings",
      "relation": "similar_to",
      "pattern": "difference array"
    },
    {
      "number": 1094,
      "title": "Car Pooling",
      "relation": "similar_to",
      "pattern": "difference array"
    },
    {
      "number": 253,
      "title": "Meeting Rooms II",
      "relation": "similar_to",
      "pattern": "difference array"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Query",
      "text": "Use a Fenwick tree when queries interleave with updates."
    },
    {
      "name": "Dimensions",
      "text": "Extend to a 2D difference array."
    }
  ],
  "patterns": [
    {
      "name": "Mark boundaries",
      "text": "Each update touches only two cells."
    },
    {
      "name": "Prefix sum restores values",
      "text": "A running sum of the differences gives the array."
    }
  ]
};
