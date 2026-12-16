// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: state graph.
import { python } from './algorithm'

const SIMILAR = [
  { number: 127, title: "Word Ladder", relation: 'similar_to', pattern: "same state graph idea" },
  { number: 773, title: "Sliding Puzzle", relation: 'similar_to', pattern: "same state graph idea" },
];

export const template = {
  category: "Breadth-first search",
  pattern: "State graph",
  templateName: "shortest-state-bfs",
  title: "Open the Lock",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Neighbours", text: "Each state has eight neighbours from turning one wheel up or down." },
    { name: "Blocked states", text: "Treat dead ends as visited from the start." },
  ],
  patterns: [
    { name: "Level count", text: "BFS depth is the number of turns." },
    { name: "Visited set", text: "Mark states on enqueue." },
  ],
};
