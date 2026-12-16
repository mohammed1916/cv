// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Degree-based path or cycle",
  templateName: "maximum-sum-of-edge-values-in-a-graph",
  title: "Maximum Sum of Edge Values in a Graph",
  similarProblems: [
    { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'split a graph into connected pieces' },
    { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'walk along edges' },
  ],
  code: python,
  commonChanges: [
    { name: 'Path or cycle', text: 'A path has two ends of degree 1; a cycle has all degrees 2.' },
    { name: 'Other degree limit', text: 'A larger limit makes the structure harder to place.' },
    { name: 'Multiple pieces', text: 'Handle each connected piece separately and give the largest values to the piece that gains the most.' },
  ],
  patterns: [
    { name: "Degree-based path or cycle", text: "A connected graph of degree at most two is a path or a cycle, so sort the values and assign them." },
  ],
};
