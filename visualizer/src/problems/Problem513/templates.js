// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree BFS",
  pattern: "Level order, first of the last level",
  templateName: "level-order-first-of-the-last-level",
  title: "Find Bottom Left Tree Value",
  similarProblems: [
    { number: 102, title: "Binary Tree Level Order Traversal", relation: 'similar_to', pattern: "level order, first of the last level" },
    { number: 199, title: "Binary Tree Right Side View", relation: 'similar_to', pattern: "level order, first of the last level" },
    { number: 515, title: "Find Largest Value in Each Tree Row", relation: 'similar_to', pattern: "level order, first of the last level" },
  ],
  code: python,
  commonChanges: [
    { name: "Rightmost value", text: "Take the last value of the deepest level instead." },
    { name: "Search style", text: "A depth first search with a depth tracker also works." },
  ],
  patterns: [
    { name: "Queue by level", text: "Process one full level at a time so the first of each is easy to note." },
    { name: "Right to left trick", text: "Visit right then left so the last visited node is the answer." },
  ],
};
