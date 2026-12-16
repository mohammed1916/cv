// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Nodes with no incoming edges.
import { python } from './algorithm';

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "in-degrees of a directed graph" },
  { number: 210, title: "Course Schedule II", relation: 'similar_to', pattern: "nodes with no incoming edge first" },
  { number: 997, title: "Find the Town Judge", relation: 'similar_to', pattern: "counting edges per node" },
];

export const template = {
  category: "Graph",
  pattern: "Nodes with no incoming edges",
  templateName: "zero-indegree",
  title: "Minimum Number of Vertices to Reach All Nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count the roots", text: "Return the number of such nodes only." },
    { name: "Cycles", text: "Handle cycles that form with a condensation step." },
  ],
  patterns: [
    { name: "In-degree", text: "Mark each node that is the target of an edge." },
    { name: "Roots", text: "The unmarked nodes are the answer." },
  ],
};
