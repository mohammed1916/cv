// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pick the k best-ranked priced items reachable from a start cell within a price range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1091, title: "Shortest Path in Binary Matrix", relation: 'similar_to', pattern: "breadth-first search on a grid" },
  { number: 994, title: "Rotting Oranges", relation: 'similar_to', pattern: "wave spreading on a grid" },
  { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "distance from sources on a grid" },
];

export const template = {
  category: "Breadth-first search",
  pattern: "Wave from the start then rank",
  templateName: "bfs-then-rank",
  title: "K Highest Ranked Items Within a Price Range",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different ranking", text: "Change the sort key for the items." },
    { name: "Many starts", text: "Seed the queue with several cells." },
  ],
  patterns: [
    { name: "Layered wave", text: "Process the grid in distance order." },
    { name: "Multi-key sort", text: "Rank by distance, then price, then row and column." },
  ],
};
