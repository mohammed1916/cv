// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the first second at which no message or reply is still travelling in the network.
import { python } from './algorithm';

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: 'similar_to', pattern: "shortest time from a source across a network" },
  { number: 1971, title: "Find if Path Exists in Graph", relation: 'similar_to', pattern: "reachability by graph traversal" },
  { number: 1129, title: "Shortest Path with Alternating Colors", relation: 'similar_to', pattern: "breadth-first search with edge labels" },
];

export const template = {
  category: "Graph",
  pattern: "Breadth-first distances, then arithmetic",
  templateName: "bfs-then-formula",
  title: "The Time When the Network Becomes Idle",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Weighted edges", text: "Replace breadth-first search by Dijkstra when links have different delays." },
    { name: "Different resend rule", text: "Change the closed form for the last send time." },
  ],
  patterns: [
    { name: "Layered search", text: "Breadth-first search gives hop counts from the source." },
    { name: "Per-node formula", text: "Compute each node's result from its distance alone." },
  ],
};
