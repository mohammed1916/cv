// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Shortest path on grids",
  pattern: "Dijkstra over stop points",
  templateName: "dijkstra-over-stop-points",
  title: "The Maze II",
  similarProblems: [
    { number: 490, title: "The Maze", relation: 'similar_to', pattern: "dijkstra over stop points" },
    { number: 499, title: "The Maze III", relation: 'similar_to', pattern: "dijkstra over stop points" },
    { number: 743, title: "Network Delay Time", relation: 'similar_to', pattern: "dijkstra over stop points" },
  ],
  code: python,
  commonChanges: [
    { name: "Stop rule", text: "Require stopping at the destination or let a pass count." },
    { name: "Cost", text: "Count the cells rolled as the edge cost." },
  ],
  patterns: [
    { name: "Roll edges", text: "Each roll is one weighted edge between stop points." },
    { name: "Relax on improvement", text: "Update a stop point only when the new distance is smaller." },
  ],
};
