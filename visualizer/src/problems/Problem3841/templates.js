import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Tree",
  pattern: "Path parity of letters",
  templateName: "palindromic-path-queries-in-a-tree",
  title: "Palindromic Path Queries in a Tree",
  similarProblems: [
    { number: 2791, title: "Count Paths That Can Form a Palindrome in a Tree", relation: "similar_to", pattern: "letter parity decides whether a path can be a palindrome" },
    { number: 1457, title: "Pseudo-Palindromic Paths in a Binary Tree", relation: "similar_to", pattern: "at most one odd letter count means a palindrome can be formed" },
    { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: "similar_to", pattern: "find the path between two nodes" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster queries", text: "Root the tree and keep a parity mask from the root; the path mask is the XOR of two root masks, with a Fenwick tree for updates." },
    { name: "Palindrome rule", text: "At most one letter with odd count lets a path be rearranged into a palindrome; require exact order and the rule changes." },
    { name: "Update type", text: "If updates change an edge label instead of a node, the affected subtree masks shift." },
  ],
  patterns: [
    { name: "Collect the path", text: "Find the nodes between the endpoints and count letter parity along them." },
    { name: "Odd counts", text: "A multiset forms a palindrome if at most one letter has an odd count." },
  ],
};
