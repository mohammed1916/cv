// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 323, title: "Number of Connected Components in an Undirected Graph", relation: 'similar_to', pattern: "count components" },
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "connected groups" },
  { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union-find edges" },
];

export const template = {
  category: "Graph",
  pattern: "Components and edge count",
  templateName: "count-the-number-of-complete-components",
  title: "Count the Number of Complete Components",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Directed", text: "For directed graphs, each pair needs edges both ways." },
    { name: "Clique size", text: "Report the largest complete component instead." },
  ],
  patterns: [
    { name: "Count both", text: "Count each component vertices and edges." },
    { name: "Complete test", text: "A complete component has size times size minus one over two edges." },
  ],
};
