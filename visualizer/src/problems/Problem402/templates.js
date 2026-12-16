// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Stack",
  "pattern": "Monotonic stack",
  "templateName": "problem402-remove-k-digits",
  "title": "Remove K Digits",
  "similarProblems": [
    {
      "number": 316,
      "title": "Remove Duplicate Letters",
      "relation": "similar_to",
      "pattern": "monotonic stack for the smallest ordering"
    },
    {
      "number": 321,
      "title": "Create Maximum Number",
      "relation": "similar_to",
      "pattern": "monotonic stack selecting digits"
    },
    {
      "number": 739,
      "title": "Daily Temperatures",
      "relation": "similar_to",
      "pattern": "monotonic stack"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Largest result",
      "text": "Flip the comparison to build the largest number."
    },
    {
      "name": "Leftover removals",
      "text": "Remove from the end if removals remain after the scan."
    }
  ],
  "patterns": [
    {
      "name": "Pop while worse",
      "text": "Pop earlier digits that are larger than the next one."
    },
    {
      "name": "Budget",
      "text": "A counter limits how many digits may be removed."
    }
  ]
};
