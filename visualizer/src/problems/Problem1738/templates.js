// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: 2D prefix XOR.
import { python } from './algorithm';

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "2D prefix sum" },
  { number: 1074, title: "Number of Submatrices That Sum to Target", relation: 'similar_to', pattern: "prefix over grids" },
];

export const template = {
  category: "Matrix",
  pattern: "2D prefix XOR",
  templateName: 'problem1738-main',
  title: "Find Kth Largest XOR Coordinate Value",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operation", text: "Replace XOR with sum." },
    { name: "Selection", text: "Use a heap of size k." },
  ],
  patterns: [
    { name: "Inclusion exclusion", text: "Combine top, left and corner." },
    { name: "Kth selection", text: "Sort or heap." },
  ],
};
