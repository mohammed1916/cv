// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Depth with node",
  templateName: "problem1123-depth-with-node",
  title: "Lowest common ancestor of deepest leaves",
  similarProblems: [
    { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: 'similar_to', pattern: "combine results from both children" },
    { number: 865, title: "Smallest Subtree with all the Deepest Nodes", relation: 'similar_to', pattern: "same task" },
  ],
  code: python,
  commonChanges: [
    { name: "Depth pairs", text: "Return depth and node together." },
    { name: "Tie", text: "Equal depths make the current node the answer." },
  ],
  patterns: [
    { name: "Post-order", text: "Return depth with a candidate." },
    { name: "Compare", text: "Choose the deeper side or this node." },
  ],
};
