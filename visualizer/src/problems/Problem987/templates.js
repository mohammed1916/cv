// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Coordinates then sort",
  templateName: "problem987-coordinates-then-sort",
  title: "Vertical Order Traversal of a Binary Tree",
  similarProblems: [
    { number: 102, title: "Binary Tree Level Order Traversal", relation: 'similar_to', pattern: "level by level" },
    { number: 314, title: "Binary Tree Vertical Order Traversal", relation: 'similar_to', pattern: "column grouping" },
    { number: 107, title: "Binary Tree Level Order Traversal II", relation: 'similar_to', pattern: "level order" },
  ],
  code: python,
  commonChanges: [
    { name: "Ties", text: "Nodes sharing a column and row are ordered by value." },
    { name: "Rows", text: "Track the row number alongside the column." },
  ],
  patterns: [
    { name: "Column and row", text: "Left child is column - 1, right is column + 1, row + 1 each." },
    { name: "Sort the group", text: "Sort the entries in a column by row then value." },
  ],
};
