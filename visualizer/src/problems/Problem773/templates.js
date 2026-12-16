// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: board state graph.
import { python } from './algorithm'

const SIMILAR = [
  { number: 752, title: "Open the Lock", relation: 'similar_to', pattern: "same board state graph idea" },
  { number: 127, title: "Word Ladder", relation: 'similar_to', pattern: "same board state graph idea" },
];

export const template = {
  category: "Breadth-first search",
  pattern: "Board state graph",
  templateName: "puzzle-state-bfs",
  title: "Sliding Puzzle",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Encoding", text: "Store each board as a string to hash it." },
    { name: "Neighbour table", text: "Precompute where the blank can move." },
  ],
  patterns: [
    { name: "Visited states", text: "Skip any board already seen." },
    { name: "Level count", text: "The depth of the goal is the answer." },
  ],
};
