// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1123, title: "Lowest Common Ancestor of Deepest Leaves", relation: 'similar_to', pattern: "same problem shape" },
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: 'similar_to', pattern: "find the node where paths meet" },
  { number: 104, title: "Maximum Depth of Binary Tree", relation: 'similar_to', pattern: "return depth from each subtree" },
];

export const template = {
  category: "Tree",
  pattern: "Post-order depth and candidate",
  templateName: "smallest-subtree-with-all-the-deepest-nodes",
  title: "Smallest Subtree with all the Deepest Nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Return pair", text: "Return depth and node together." },
    { name: "Tie rule", text: "When child depths are equal, the current node is the answer." },
  ],
  patterns: [
    { name: "Bottom up", text: "Children report first, then the parent decides." },
    { name: "Deeper side", text: "If one side is deeper, keep its candidate." },
  ],
};
