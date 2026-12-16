// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Walk the right spine",
  templateName: "problem998-walk-the-right-spine",
  title: "Maximum Binary Tree II",
  similarProblems: [
    { number: 654, title: "Maximum Binary Tree", relation: 'similar_to', pattern: "build with a max root" },
    { number: 701, title: "Insert into a Binary Search Tree", relation: 'similar_to', pattern: "insert along a path" },
  ],
  code: python,
  commonChanges: [
    { name: "Where it goes", text: "Descend right while the new value is smaller than the node." },
    { name: "New root", text: "If the new value is larger than the current node, it takes that place and the old subtree goes left." },
  ],
  patterns: [
    { name: "Right spine", text: "A value appended at the end can only sit on the right spine." },
    { name: "Wrap a subtree", text: "The displaced subtree becomes the left child of the new node." },
  ],
};
