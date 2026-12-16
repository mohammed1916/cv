// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Index arithmetic on a tree",
  templateName: "problem1261-main",
  title: "Find Elements in a Contaminated Binary Tree",
  similarProblems: [
    {
      "number": 1008,
      "title": "Construct Binary Search Tree from Preorder Traversal",
      "relation": "similar_to",
      "pattern": "build a tree from values"
    },
    {
      "number": 919,
      "title": "Complete Binary Tree Inserter",
      "relation": "similar_to",
      "pattern": "child index 2x+1 and 2x+2"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Store values in a set", text: "Keep recovered values in a set for lookup." },
    { name: "Bit path lookup", text: "Walk the bits of target plus one to test membership without a set." },
  ],
  patterns: [
    { name: "Child index formulas", text: "Left is 2x+1 and right is 2x+2." },
    { name: "Recover on construction", text: "Fix every value once while building." },
  ],
};
