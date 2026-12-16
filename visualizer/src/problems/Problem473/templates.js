// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Fill sides by backtracking",
  templateName: "fill-sides-by-backtracking",
  title: "Matchsticks to Square",
  similarProblems: [
    { number: 698, title: "Partition to K Equal Sum Subsets", relation: 'similar_to', pattern: "fill sides by backtracking" },
    { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "fill sides by backtracking" },
  ],
  code: python,
  commonChanges: [
    { name: "Number of sides", text: "Change the side count from four to k and the target side length becomes total divided by k." },
    { name: "Sorting order", text: "Sorting sticks from longest first prunes dead branches much earlier." },
  ],
  patterns: [
    { name: "Side sums array", text: "Keep one running sum per side and try each stick on each side." },
    { name: "Undo on failure", text: "Subtract the stick again when a branch fails so the next try starts clean." },
  ],
};
