// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Shortest path on grids",
  pattern: "Dijkstra over stop points",
  templateName: "dijkstra-over-stop-points",
  title: "The Maze III",
  similarProblems: [
    { number: 505, title: "The Maze II", relation: 'similar_to', pattern: "dijkstra over stop points" },
    { number: 490, title: "The Maze", relation: 'similar_to', pattern: "dijkstra over stop points" },
    { number: 743, title: "Network Delay Time", relation: 'similar_to', pattern: "dijkstra over stop points" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie breaking", text: "Compare path strings when distances tie." },
    { name: "Hole rule", text: "The hole stops the roll in the middle of a run." },
  ],
  patterns: [
    { name: "Weighted edges", text: "A roll costs its length, so use a priority queue." },
    { name: "Path string", text: "Store the move letters with each distance to compare ties." },
  ],
};
