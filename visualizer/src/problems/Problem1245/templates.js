// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Two sweeps for the diameter",
  templateName: "problem1245-main",
  title: "Tree Diameter",
  similarProblems: [
    {
      "number": 543,
      "title": "Diameter of Binary Tree",
      "relation": "similar_to",
      "pattern": "longest path in a tree"
    },
    {
      "number": 310,
      "title": "Minimum Height Trees",
      "relation": "similar_to",
      "pattern": "farthest nodes in a tree"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Weighted edges", text: "Use a weighted sweep when edges carry lengths." },
    { name: "Depth first", text: "Replace the sweeps with one depth-first pass tracking the two deepest branches." },
  ],
  patterns: [
    { name: "Farthest from anywhere", text: "The farthest node from any start is one end of a longest path." },
    { name: "Second sweep", text: "The farthest node from that end gives the length." },
  ],
};
