// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Skip zeros in matrix product",
  "templateName": "sparse-matrix-multiplication",
  "title": "Sparse Matrix Multiplication",
  "similarProblems": [
    {
      "number": 43,
      "title": "Multiply Strings",
      "relation": "similar_to",
      "pattern": "skip zeros in matrix product"
    },
    {
      "number": 867,
      "title": "Transpose Matrix",
      "relation": "similar_to",
      "pattern": "skip zeros in matrix product"
    },
    {
      "number": 566,
      "title": "Reshape the Matrix",
      "relation": "similar_to",
      "pattern": "skip zeros in matrix product"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Storage",
      "text": "Keep a list of nonzeros per row to skip faster."
    },
    {
      "name": "Dimensions",
      "text": "Check that columns of the left match rows of the right."
    }
  ],
  "patterns": [
    {
      "name": "Loop order",
      "text": "Iterating nonzeros of the left matrix first avoids wasted work."
    },
    {
      "name": "Accumulate into result",
      "text": "Each product adds into one result cell."
    }
  ]
};
