// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Group by diagonal",
  templateName: "problem1329-group-by-diagonal",
  title: "Sort the Matrix Diagonally",
  similarProblems: [
    { number: 498, title: "Diagonal Traverse", relation: 'similar_to', pattern: "diagonal walks" },
    { number: 1424, title: "Diagonal Traverse II", relation: 'similar_to', pattern: "diagonal grouping" },
    { number: 566, title: "Reshape the Matrix", relation: 'similar_to', pattern: "matrix reshape" },
  ],
  code: python,
  commonChanges: [
    { name: "Key", text: "Cells on one diagonal share i - j." },
    { name: "Write back", text: "Put the sorted values back in order along each diagonal." },
  ],
  patterns: [
    { name: "Collect and sort", text: "Gather each diagonal into a list and sort." },
    { name: "Write back", text: "Return the values to the same diagonal." },
  ],
};
