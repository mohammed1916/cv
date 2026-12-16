// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Level-order queue",
  templateName: "problem919-level-order-queue",
  title: "Complete Binary Tree Inserter",
  similarProblems: [
    { number: 958, title: "Check Completeness of a Binary Tree", relation: 'similar_to', pattern: "level-order with gaps" },
    { number: 222, title: "Count Complete Tree Nodes", relation: 'similar_to', pattern: "structure of a complete tree" },
    { number: 102, title: "Binary Tree Level Order Traversal", relation: 'similar_to', pattern: "queue by levels" },
  ],
  code: python,
  commonChanges: [
    { name: "Insert position", text: "Pop from the front of the queue until a node with a free child slot is found." },
    { name: "Index form", text: "A complete tree stored in an array finds the parent at index (i - 1) // 2." },
  ],
  patterns: [
    { name: "Queue of open slots", text: "Only nodes with a missing child stay in the queue." },
    { name: "Attach then enqueue", text: "A new node joins the queue after it is attached." },
  ],
};
