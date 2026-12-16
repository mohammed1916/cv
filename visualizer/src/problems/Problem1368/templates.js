// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Deque with free and costly moves.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1293, title: "Shortest Path in a Grid with Obstacles Elimination", relation: "similar_to", pattern: "BFS on a grid with a resource" },
  { number: 2290, title: "Minimum Obstacle Removal to Reach Corner", relation: "similar_to", pattern: "the same 0-1 BFS with obstacle costs" },
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "shortest distances with weighted edges" },
];

export const template = {
  category: "0-1 BFS",
  pattern: "Deque with free and costly moves",
  templateName: "deque-with-free-and-costly-moves",
  title: "Minimum Cost to Make at Least One Valid Path in a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost", text: "Edges of weight 0 and 1 stay on the deque; other weights need a heap." },
    { name: "Goal", text: "Return the path as well as its cost." },
  ],
  patterns: [
    { name: "Front or back", text: "Free moves go to the front and costly ones to the back." },
    { name: "Best seen cost", text: "A cell is updated only when a cheaper cost arrives." },
  ],
};
