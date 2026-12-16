// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Leaf-to-root strings",
  templateName: "problem988-leaf-to-root-strings",
  title: "Smallest String Starting From Leaf",
  similarProblems: [
    { number: 257, title: "Binary Tree Paths", relation: 'similar_to', pattern: "all root-to-leaf paths" },
    { number: 129, title: "Sum Root to Leaf Numbers", relation: 'similar_to', pattern: "accumulate along a path" },
    { number: 112, title: "Path Sum", relation: 'similar_to', pattern: "check path at a leaf" },
  ],
  code: python,
  commonChanges: [
    { name: "Direction", text: "Build the path from the root and reverse it at a leaf." },
    { name: "Prefix rule", text: "A shorter string that is a prefix of another sorts first." },
  ],
  patterns: [
    { name: "DFS path", text: "Carry the letters from the root down to each leaf." },
    { name: "Keep the best", text: "Compare against the smallest string found so far." },
  ],
};
