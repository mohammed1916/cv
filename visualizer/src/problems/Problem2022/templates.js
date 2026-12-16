// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Fill each row in order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 566, title: "Reshape the Matrix", relation: 'similar_to', pattern: "reshape in row-major order" },
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "walks a matrix" },
];

export const template = {
  category: "Array indexing",
  pattern: "Row-major fill",
  templateName: "row-major-reshape",
  title: "Convert to 2D array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Column order", text: "Fill by columns." },
    { name: "Flatten", text: "Go the other way." },
  ],
  patterns: [
    { name: "Index math", text: "Row is index over n." },
    { name: "Size check", text: "m times n must match." },
  ],
};
