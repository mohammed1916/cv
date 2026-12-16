// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 943, title: "Find the Shortest Superstring", relation: 'similar_to', pattern: "bitmask over visited items" },
  { number: 864, title: "Shortest Path to Get All Keys", relation: 'similar_to', pattern: "state includes a bitmask" },
  { number: 1125, title: "Smallest Sufficient Team", relation: 'similar_to', pattern: "bitmask dp over a set" },
];

export const template = {
  category: "Graph search",
  pattern: "BFS over visited-set states",
  templateName: "shortest-path-visiting-all-nodes",
  title: "Shortest Path Visiting All Nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start", text: "Start from every node with its own bit set." },
    { name: "Done test", text: "Stop when the mask has all bits set." },
  ],
  patterns: [
    { name: "State is mask plus node", text: "The same node may be visited again with different masks." },
    { name: "Bit operations", text: "Set a bit with OR and test full coverage with equality." },
  ],
};
