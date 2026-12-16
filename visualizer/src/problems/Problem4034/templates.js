// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Breadth-First Search',
  pattern: 'Breadth-first search over the board',
  templateName: 'approach-breadth-first-search-over-the-board',
  title: 'Minimum Bishop Moves to Reach Target',
  similarProblems: [
    { number: 1197, title: "Minimum Knight Moves", relation: "similar_to", pattern: "shortest number of moves for one chess piece on a board" },
    { number: 1091, title: "Shortest Path in Binary Matrix", relation: "similar_to", pattern: "breadth-first search for fewest steps on a grid" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Different piece", text: "Swap the move list: knight jumps are fixed offsets; a bishop slides along each diagonal until the edge." },
    { name: "Blocked squares", text: "Stop a slide at a blocked square and skip it." },
    { name: "Colour check", text: "A bishop stays on one colour, so a target on the other colour is unreachable and can be answered at once." },
  ],
  patterns: [
    { name: "Level by level", text: "Breadth-first search reaches squares in order of move count, so the first time the target is seen is the answer." },
    { name: "Slide along a diagonal", text: "From each square, walk each of the four diagonals and record every unseen square." },
    { name: "Visited map", text: "Store the distance of each square so none is queued twice." },
  ],
};
