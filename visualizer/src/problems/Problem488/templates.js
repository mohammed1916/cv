// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "BFS and backtracking",
  pattern: "State search with collapsing",
  templateName: "state-search-with-collapsing",
  title: "Zuma Game",
  similarProblems: [
    { number: 546, title: "Remove Boxes", relation: 'similar_to', pattern: "state search with collapsing" },
    { number: 301, title: "Remove Invalid Parentheses", relation: 'similar_to', pattern: "state search with collapsing" },
  ],
  code: python,
  commonChanges: [
    { name: "Collapse size", text: "Change the run length that removes balls." },
    { name: "State pruning", text: "Skip repeated board and hand pairs with a visited set." },
  ],
  patterns: [
    { name: "Breadth first search", text: "The first time the board empties, the number of used balls is the minimum." },
    { name: "Cascade removal", text: "After removing a run, check again because neighbors may now match." },
  ],
};
