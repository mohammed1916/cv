// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", relation: "similar_to", pattern: "the mirrored version with a preorder root" },
  { number: 889, title: "Construct Binary Tree from Preorder and Postorder Traversal", relation: "similar_to", pattern: "two orders without inorder" },
  { number: 654, title: "Maximum Binary Tree", relation: "similar_to", pattern: "pick a root, then split the array" },
];

export const template = {
  category: "Tree construction",
  pattern: "Root from one order, split by inorder",
  templateName: "rebuild-from-traversals",
  title: "Construct Binary Tree from Inorder and Postorder Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Root source", text: "Preorder takes the first value, postorder takes the last." },
    { name: "Build order", text: "Postorder rebuilds right before left; preorder rebuilds left before right." },
  ],
  patterns: [
    { name: "Index map", text: "Store each inorder position in a map for quick splitting." },
    { name: "Slice by count", text: "The size of the left slice tells how many values belong to the left subtree." },
  ],
};
