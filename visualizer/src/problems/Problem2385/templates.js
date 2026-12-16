// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Treat the tree as an undirected graph and spread infection outward from the start node with breadth-first search.',
  templateName: 'amount-of-time-for-binary-tree-to-be-infected',
  title: 'Amount of Time for Binary Tree to Be Infected',
  similarProblems: [
    { number: 863, title: "All Nodes Distance K in Binary Tree", relation: "similar_to", pattern: "treat a tree as an undirected graph" },
    { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "spread outward level by level" },
    { number: 994, title: "Rotting Oranges", relation: "similar_to", pattern: "BFS spreading with time steps" },
  ],
  code: python,
  commonChanges: [
    { name: "Undirected edges", text: "Add a parent link so infection can move upward as well as downward." },
    { name: "Several sources", text: "Start BFS from all sources at once for the multi-source version." },
  ],
  patterns: [
    { name: "Parent map", text: "Build the parent of every node first." },
    { name: "BFS levels", text: "Each BFS level is one minute; the answer is the number of levels reached." },
  ],
};
