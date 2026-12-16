// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 94, title: "Binary Tree Inorder Traversal", relation: "similar_to", pattern: "visit between children" },
  { number: 144, title: "Binary Tree Preorder Traversal", relation: "similar_to", pattern: "visit before children" },
  { number: 590, title: "N-ary Tree Postorder Traversal", relation: "similar_to", pattern: "the same walk on many children" },
];

export const template = {
  category: "Tree traversal",
  pattern: "Postorder with a stack",
  templateName: "postorder-stack",
  title: "Binary Tree Postorder Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Visit time", text: "Record the node earlier for preorder or inorder." },
    { name: "Reverse trick", text: "A modified preorder reversed gives postorder." },
  ],
  patterns: [
    { name: "Children first", text: "The node waits until both children have been recorded." },
    { name: "Last visited marker", text: "Track the last visited node to know when the right side is done." },
  ],
};
