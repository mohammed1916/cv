// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 127, title: "Word Ladder", relation: "similar_to", pattern: "only the shortest length is needed" },
  { number: 752, title: "Open the Lock", relation: "similar_to", pattern: "BFS over one-change states" },
  { number: 433, title: "Minimum Genetic Mutation", relation: "similar_to", pattern: "one-change steps through a bank" },
];

export const template = {
  category: "Graph search",
  pattern: "BFS levels then path recovery",
  templateName: "bfs-all-shortest-paths",
  title: "Word Ladder II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Length or paths", text: "Return only the level count for the length version." },
    { name: "Neighbour rule", text: "Change the one-letter rule to another edit rule." },
  ],
  patterns: [
    { name: "Parent lists", text: "Store every shortest parent of each word, not just one." },
    { name: "Back-trace", text: "Build the paths from the end word back to the start." },
  ],
};
