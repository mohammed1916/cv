// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Grid minimum path",
  templateName: "grid-min-path",
  title: "Minimum Path Sum",
  similarProblems: [
    { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "grid minimum path" },
    { number: 63, title: "Unique Paths II", relation: 'similar_to', pattern: "grid minimum path" },
    { number: 120, title: "Triangle", relation: 'similar_to', pattern: "grid minimum path" },
  ],
  code: python,
  commonChanges: [
    { name: "Rolling row", text: "Keep a single row of best costs." },
    { name: "Rebuild the path", text: "Walk backward choosing the smaller neighbour to list the path." },
  ],
  patterns: [
    { name: "Two inputs", text: "Each cell depends on the cell above and the cell to the left." },
    { name: "Edges", text: "The first row and column accumulate along one direction only." },
  ],
};
