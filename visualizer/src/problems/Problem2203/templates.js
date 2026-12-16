// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: 'similar_to', pattern: "single-source shortest paths" },
  { number: 787, title: "Cheapest Flights Within K Stops", relation: 'similar_to', pattern: "weighted shortest paths with a limit" },
  { number: 1514, title: "Path with Maximum Probability", relation: 'similar_to', pattern: "shortest path on a weighted graph" },
];

export const template = {
  category: "Graph",
  pattern: "Three Dijkstra runs and a meeting node",
  templateName: "minimum-weighted-subgraph-with-the-required-paths",
  title: "Minimum Weighted Subgraph With the Required Paths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reverse graph", text: "Run the third search on reversed edges to measure distance to the destination." },
    { name: "Undirected edges", text: "For undirected graphs the reverse run is the same graph." },
  ],
  patterns: [
    { name: "Meeting node", text: "Try every node as the point where the two paths join and take the cheapest sum." },
    { name: "Shared edges once", text: "Counting the shared tail once is what makes joining cheaper than two separate paths." },
  ],
};
