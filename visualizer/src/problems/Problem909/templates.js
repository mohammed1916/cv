// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Breadth-first search",
  templateName: "problem909-breadth-first-search",
  title: "Snakes and Ladders",
  similarProblems: [
    { number: 127, title: "Word Ladder", relation: 'similar_to', pattern: "shortest number of steps through states" },
    { number: 752, title: "Open the Lock", relation: 'similar_to', pattern: "BFS over states with moves" },
  ],
  code: python,
  commonChanges: [
    { name: "Move rule", text: "Replace the one to six dice steps with whatever moves the state allows; the layer count stays the answer." },
    { name: "Board mapping", text: "Only the square-to-cell conversion depends on the zigzag layout; the search itself is unchanged." },
  ],
  patterns: [
    { name: "Layered frontier", text: "Each queue layer is one more move, so the first arrival at the goal is shortest." },
    { name: "Visited set", text: "Mark a square when it is queued, so no square is queued twice." },
  ],
};
