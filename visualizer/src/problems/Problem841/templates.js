// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 133, title: "Clone Graph", relation: 'similar_to', pattern: "visit every node once" },
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "traverse connected nodes" },
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "search to cover all reachable cells" },
];

export const template = {
  category: "Graph search",
  pattern: "Reachability from a start",
  templateName: "keys-and-rooms",
  title: "Keys and Rooms",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Stack or queue", text: "Depth-first with a stack or breadth-first with a queue both work." },
    { name: "Check", text: "Compare the number visited with the total." },
  ],
  patterns: [
    { name: "Visited set", text: "Mark rooms opened to avoid repeats." },
    { name: "Keys as edges", text: "Each key is an edge to another room." },
  ],
};
