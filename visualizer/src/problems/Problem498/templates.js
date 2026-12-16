// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix traversal",
  pattern: "Alternating diagonal walk",
  templateName: "alternating-diagonal-walk",
  title: "Diagonal Traverse",
  similarProblems: [
    { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "alternating diagonal walk" },
    { number: 1424, title: "Diagonal Traverse II", relation: 'similar_to', pattern: "alternating diagonal walk" },
  ],
  code: python,
  commonChanges: [
    { name: "Direction rule", text: "Reverse alternate diagonals instead of bouncing at walls." },
    { name: "Diagonal index", text: "Cells on one diagonal share the same row plus column." },
  ],
  patterns: [
    { name: "Boundary turn", text: "At an edge, step right or down and flip the direction." },
    { name: "Sum of indexes", text: "Group cells by row plus column to build each diagonal." },
  ],
};
