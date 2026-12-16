// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union-find" },
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "connected components with union-find" },
  { number: 323, title: "Number of Connected Components in an Undirected Graph", relation: 'similar_to', pattern: "union-find components" },
];

export const template = {
  category: "Union-find",
  pattern: "Add nodes in value order",
  templateName: "number-of-good-paths",
  title: "Number of Good Paths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sum of path", text: "Track sums instead of equal endpoints." },
    { name: "Edges sorted", text: "Process edges by the larger endpoint value." },
  ],
  patterns: [
    { name: "Value order", text: "Join a node only to neighbours of smaller or equal value." },
    { name: "Count by root", text: "Equal values in one component form pairs." },
  ],
};
