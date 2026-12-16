// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "closest-node-to-path-in-tree",
  title: "Closest Node to Path in Tree",
  similarProblems: [
    { number: 1740, title: "Find Distance in a Binary Tree", relation: "similar_to", pattern: "distance between two nodes via their path" },
    { number: 863, title: "All Nodes Distance K in Binary Tree", relation: "similar_to", pattern: "BFS with parent links on a tree" },
    { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: "similar_to", pattern: "the point where two root paths meet" },
  ],
  code: python,
  commonChanges: [
    { name: "Rooted version", text: "With a fixed root, use the lowest common ancestor of the three nodes instead of building the whole path." },
    { name: "Edge weights", text: "With weights, track distance sums instead of hop counts when comparing path vertices." },
  ],
  patterns: [
    { name: "Parent array", text: "BFS from the start records a parent for every node, so the path to the end can be read backwards." },
    { name: "Nearest on path", text: "For each query, run a BFS from the node and stop at the first path vertex reached." },
  ],
};
