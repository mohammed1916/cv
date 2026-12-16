// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sparse storage.
import { python } from './algorithm';

const SIMILAR = [
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'matching entries of two lists' },
  { number: 311, title: "Sparse Matrix Multiplication", relation: 'similar_to', pattern: "storing and multiplying only nonzero entries" },
];

export const template = {
  category: "Hash table",
  pattern: "Sparse storage",
  templateName: "sparse-vector",
  title: "Dot Product of Two Sparse Vectors",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Two pointers", text: "Use sorted index lists with two pointers." },
    { name: "Matrix", text: "Extend to a sparse matrix product." },
  ],
  patterns: [
    { name: "Store the nonzero", text: "A map from index to value skips zeros." },
    { name: "Iterate the smaller", text: "Loop over the smaller map and look up in the other." },
  ],
};
