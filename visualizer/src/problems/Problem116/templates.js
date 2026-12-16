// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 117, title: "Populating Next Right Pointers in Each Node II", relation: "similar_to", pattern: "the same linking on any tree" },
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "a queue per level also works" },
  { number: 199, title: "Binary Tree Right Side View", relation: "similar_to", pattern: "level by level reading" },
];

export const template = {
  category: "Tree pointers",
  pattern: "Use already-linked level above",
  templateName: "next-pointer-levels",
  title: "Populating Next Right Pointers in Each Node",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any tree shape", text: "Walk the finished level with a dummy head to find the next child." },
    { name: "Queue version", text: "Link nodes while draining a level queue, using extra space." },
  ],
  patterns: [
    { name: "Perfect tree shortcut", text: "Every node has two children or none, so cousins link through the parent." },
    { name: "Use the level above", text: "A completed upper level lets you walk across to link the next one." },
  ],
};
