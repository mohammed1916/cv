// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// List every vertex that can reach each node in a directed acyclic graph.
import { python } from './algorithm';

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "topological order" },
  { number: 210, title: "Course Schedule II", relation: 'similar_to', pattern: "topological sort" },
  { number: 802, title: "Find Eventual Safe States", relation: 'similar_to', pattern: "reachability in a directed graph" },
];

export const template = {
  category: "Graph",
  pattern: "Topological order with sets",
  templateName: "topological-sets",
  title: "All Ancestors of a Node in a Directed Acyclic Graph",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Descendants", text: "Reverse every edge first." },
    { name: "Cycle check", text: "Fail if the sort does not visit every node." },
  ],
  patterns: [
    { name: "Topological order", text: "Process parents before children." },
    { name: "Union of sets", text: "Pass the ancestor set to each child." },
  ],
};
