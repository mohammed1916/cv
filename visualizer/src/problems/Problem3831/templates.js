import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Binary Search Tree",
  pattern: "Level-order collection and median",
  templateName: "level-median",
  title: "Median of a binary search tree level",
  similarProblems: [
    { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "collect the values of one level in a breadth-first walk" },
    { number: 701, title: "Insert into a Binary Search Tree", relation: "similar_to", pattern: "insert values one by one using the search rule" },
    { number: 295, title: "Find Median from Data Stream", relation: "similar_to", pattern: "pick a middle value from a collection" },
  ],
  code: python,
  commonChanges: [
    { name: "Lower median", text: "Use index (len - 1) // 2 instead of len // 2 for the lower middle." },
    { name: "Another statistic", text: "Return the sum or the maximum of the level instead of the median." },
    { name: "Missing level", text: "Decide the return for a level beyond the tree height; here it is -1." },
  ],
  patterns: [
    { name: "Build, walk, sort", text: "Insert in order, walk breadth-first to the depth, sort that level and take the middle." },
    { name: "Edge cases", text: "A level past the height gives -1; a single node level returns its value." },
  ],
};
