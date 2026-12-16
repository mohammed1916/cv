// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 742, title: "Closest Leaf in a Binary Tree", relation: 'similar_to', pattern: "treat the tree as a graph from a target" },
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: 'similar_to', pattern: "use ancestors" },
  { number: 2385, title: "Amount of Time for Binary Tree to Be Infected", relation: 'similar_to', pattern: "spread from a starting node through the tree" },
];

export const template = {
  category: "Tree",
  pattern: "Parent links then breadth-first search",
  templateName: "all-nodes-distance-k-in-binary-tree",
  title: "All Nodes Distance K in Binary Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Distance", text: "Stop at distance k, or search for the nearest of a kind." },
    { name: "Start node", text: "Start from any node once parent links exist." },
  ],
  patterns: [
    { name: "Parent map", text: "Record each node parent so the search can move up." },
    { name: "Visited set", text: "Avoid going back along the edge you came from." },
  ],
};
