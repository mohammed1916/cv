// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Stack of ancestors",
  templateName: "problem1028-stack-of-ancestors",
  title: "Recover a Tree From Preorder Traversal",
  similarProblems: [
    { number: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", relation: 'similar_to', pattern: "rebuild from a traversal" },
    { number: 297, title: "Serialize and Deserialize Binary Tree", relation: 'similar_to', pattern: "tree text form" },
    { number: 331, title: "Verify Preorder Serialization of a Binary Tree", relation: 'similar_to', pattern: "track open slots" },
  ],
  code: python,
  commonChanges: [
    { name: "Depth", text: "The number of dashes gives the depth of the node." },
    { name: "Attach", text: "Pop the stack to that depth, then attach as left or right." },
  ],
  patterns: [
    { name: "Parse a value and depth", text: "Read dashes, then digits." },
    { name: "Ancestor stack", text: "The stack top is the parent of the next node." },
  ],
};
