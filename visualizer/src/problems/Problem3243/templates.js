// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3244, title: "Shortest Distance After Road Addition Queries II", relation: "similar_to", pattern: "same updates with a larger input" },
  { number: 127, title: "Word Ladder", relation: "similar_to", pattern: "breadth-first search for a shortest path" },
];

export const template = {
  category: "Graph",
  pattern: 'Breadth-first search per query',
  templateName: 'problem3243-main',
  title: 'Shortest Distance After Road Addition Queries I',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster updates", text: "Store the best distance to each node and only relax forward from the new edge." },
    { name: "Edge direction", text: "Treat roads as one-way or two-way as the statement says." },
    { name: "Weights", text: "With weights, use Dijkstra instead of plain breadth-first search." },
  ],
  patterns: [
    { name: "Add then search", text: "Add the new road, then run a fresh breadth-first search from the start." },
    { name: "Distance to last city", text: "The answer after each query is the distance to the final node." },
  ],
};
