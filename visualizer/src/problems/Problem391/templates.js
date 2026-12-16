// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Geometry",
  "pattern": "Corner parity",
  "templateName": "problem391-perfect-rectangle",
  "title": "Perfect Rectangles",
  "similarProblems": [
    {
      "number": 850,
      "title": "Rectangle Area II",
      "relation": "similar_to",
      "pattern": "area of a union of rectangles"
    },
    {
      "number": 223,
      "title": "Rectangle Area",
      "relation": "similar_to",
      "pattern": "overlap of two rectangles"
    },
    {
      "number": 836,
      "title": "Rectangle Overlap",
      "relation": "similar_to",
      "pattern": "rectangle intersection test"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Area check",
      "text": "The area sum must equal the bounding rectangle area."
    },
    {
      "name": "Sweep line",
      "text": "A sweep over x finds the overlap directly but costs more."
    }
  ],
  "patterns": [
    {
      "name": "Toggle set",
      "text": "A corner that appears an even number of times cancels out."
    },
    {
      "name": "Two conditions",
      "text": "Both the area test and the corner test are needed."
    }
  ]
};
