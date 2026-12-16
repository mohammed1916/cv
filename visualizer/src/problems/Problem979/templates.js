// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Post-order surplus",
  templateName: "problem979-post-order-surplus",
  title: "Distribute Coins in Binary Tree",
  similarProblems: [
    { number: 968, title: "Binary Tree Cameras", relation: 'similar_to', pattern: "post-order state" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: 'similar_to', pattern: "post-order accumulation" },
    { number: 543, title: "Diameter of Binary Tree", relation: 'similar_to', pattern: "combine child results" },
  ],
  code: python,
  commonChanges: [
    { name: "Excess", text: "A node returns its coins minus one, counting what it keeps." },
    { name: "Moves", text: "Add the absolute value of each excess to the total." },
  ],
  patterns: [
    { name: "Edge flow", text: "Each edge carries the surplus or deficit of its subtree." },
    { name: "Absolute sum", text: "The answer is the sum of absolute flows." },
  ],
};
