// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 116, title: "Populating Next Right Pointers in Each Node", relation: "similar_to", pattern: "simpler perfect-tree version" },
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "queue per level" },
  { number: 199, title: "Binary Tree Right Side View", relation: "similar_to", pattern: "one node per level" },
];

export const template = {
  category: "Tree pointers",
  pattern: "Dummy head per level",
  templateName: "next-pointer-dummy",
  title: "Populating Next Right Pointers in Each Node II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Space", text: "A queue is easier but uses extra memory; the dummy head uses none." },
    { name: "Result shape", text: "Return the last node of each level for a side view." },
  ],
  patterns: [
    { name: "Dummy and tail", text: "A dummy head and a tail pointer build the next level chain." },
    { name: "Move down", text: "When a level is linked, step to the dummy next to start the next level." },
  ],
};
