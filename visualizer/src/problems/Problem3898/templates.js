import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Graph",
  pattern: "Row sums of an adjacency matrix",
  templateName: "degree-count",
  title: "Find the degree of each vertex",
  similarProblems: [
    { number: 997, title: "Find the Town Judge", relation: "similar_to", pattern: "count incoming and outgoing edges per node" },
    { number: 1971, title: "Find if Path Exists in Graph", relation: "similar_to", pattern: "work with an adjacency structure" },
  ],
  code: python,
  commonChanges: [
    { name: "Directed graph", text: "Split into the in-degree (column sum) and out-degree (row sum)." },
    { name: "Edge list input", text: "Increment each endpoint counter for every edge." },
    { name: "Self loops", text: "Count a self loop twice if it is allowed in the undirected case." },
  ],
  patterns: [
    { name: "Sum a row", text: "The degree of a vertex is the sum of its row." },
    { name: "Symmetric matrix", text: "In an undirected graph the matrix is symmetric, so rows and columns agree." },
  ],
};
