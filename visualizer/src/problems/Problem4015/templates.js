// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Depth scan',
  templateName: 'problem4015-main',
  title: 'Weighted Sum of a Tree',
  similarProblems: [
    { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "depth in a tree given only parent links" },
    { number: 104, title: "Maximum Depth of Binary Tree", relation: "similar_to", pattern: "depth of every node and the overall height" },
  ],
  code: python,
  commonChanges: [
    { name: "Weight by depth", text: "The weight here is height minus depth plus one. Use the depth directly if deeper nodes should weigh more." },
    { name: "Recursion instead", text: "Compute depth by calling the parent first and storing the result, which gives the same table." },
    { name: "Many roots", text: "If more than one node can be a root, give each root depth 1 before filling the rest." },
  ],
  patterns: [
    { name: "Depth from parent links", text: "Walk up from a node until a known depth is found, then fill the chain back down." },
    { name: "Height first", text: "The weight needs the overall height, so finish all depths before the weighted sum." },
    { name: "Single node", text: "A lone root has depth 1 and height 1, so its weight is 1." },
  ],
};
