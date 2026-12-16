// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 94, title: "Binary Tree Inorder Traversal", relation: "similar_to", pattern: "visit between children" },
  { number: 145, title: "Binary Tree Postorder Traversal", relation: "similar_to", pattern: "visit after children" },
  { number: 589, title: "N-ary Tree Preorder Traversal", relation: "similar_to", pattern: "the same walk on many children" },
];

export const template = {
  category: "Tree traversal",
  pattern: "Stack-based preorder",
  templateName: "preorder-stack",
  title: "Binary Tree Preorder Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Visit time", text: "Move the append to change to inorder or postorder." },
    { name: "Stack versus recursion", text: "A stack gives the same order without the call stack." },
  ],
  patterns: [
    { name: "Push right then left", text: "Push the right child first so the left is popped first." },
    { name: "Visit on pop", text: "Record a value as soon as it leaves the stack." },
  ],
};
