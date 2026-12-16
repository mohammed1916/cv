// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3208, title: "Alternating Groups II", relation: "similar_to", pattern: "same idea with a fixed length" },
  { number: 3206, title: "Alternating Groups I", relation: "similar_to", pattern: "alternating idea over a circle" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Recount alternating runs after each update",
  templateName: "alternating-runs-per-query",
  title: "Alternating Groups III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fast updates", text: "Keep the run lengths in a tree so each update fixes only a few runs." },
    { name: "Group size", text: "Each query asks for a different size; a run of length L gives L-size+2 groups." },
    { name: "Full circle", text: "If every neighbour pair differs, every start works and the answer is n." },
  ],
  patterns: [
    { name: "Run lengths", text: "Mark each neighbour pair that differs and measure maximal runs of marks." },
    { name: "Count by size", text: "A run of r good pairs holds max(0, r-size+2) groups." },
    { name: "Point update", text: "A colour change flips two neighbour marks." },
  ],
};
