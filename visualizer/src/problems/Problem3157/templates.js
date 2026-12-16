// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1161, title: "Maximum Level Sum of a Binary Tree", relation: "similar_to", pattern: "level sums with the earliest extreme level" },
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "visit the tree one level at a time" },
  { number: 637, title: "Average of Levels in Binary Tree", relation: "similar_to", pattern: "one number per level" },
];

export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "find-the-level-of-tree-with-minimum-sum",
  title: "Find the Level of Tree with Minimum Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest instead", text: "Switch the comparison to a strict greater-than to find the level with the maximum sum." },
    { name: "Tie rule", text: "Keep the earlier level on a tie with a strict comparison; use less-or-equal to prefer the later one." },
    { name: "Level numbering", text: "Count levels from 1 or from 0 as the statement says." },
  ],
  patterns: [
    { name: "Level sweep", text: "Process a queue one level at a time and add the values of that level." },
    { name: "Earliest best", text: "Replace the stored best only when a level is strictly smaller." },
    { name: "Empty tree", text: "Check the empty case before the sweep." },
  ],
};
