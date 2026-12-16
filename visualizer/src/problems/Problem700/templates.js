// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 701, title: "Insert into a Binary Search Tree", relation: 'similar_to', pattern: "follow the same left or right path, then attach the new node" },
  { number: 450, title: "Delete Node in a BST", relation: 'similar_to', pattern: "find the node on the same path, then repair the tree" },
  { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "use the same ordering rule to check every node" },
];

export const template = {
  category: "Binary search tree",
  pattern: "Walk one side of a search tree",
  templateName: "search-in-a-binary-search-tree",
  title: "Search in a Binary Search Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Return value", text: "Return the node, a boolean, or the parent, depending on what the caller needs." },
    { name: "Recursion or loop", text: "The walk is a single path, so a loop with no stack works as well as recursion." },
  ],
  patterns: [
    { name: "One side only", text: "Each comparison discards a whole subtree, so the cost is the tree height." },
    { name: "Ordering invariant", text: "Everything left is smaller and everything right is larger, which makes the choice safe." },
  ],
};
