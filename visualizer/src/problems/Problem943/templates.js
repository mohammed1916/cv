// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Bitmask over a visited set",
  templateName: "problem943-bitmask-over-a-visited-set",
  title: "Find the Shortest Superstring",
  similarProblems: [
    { number: 847, title: "Shortest Path Visiting All Nodes", relation: 'similar_to', pattern: "state is visited set plus last node" },
    { number: 1125, title: "Smallest Sufficient Team", relation: 'similar_to', pattern: "bitmask of covered needs" },
    { number: 698, title: "Partition to K Equal Sum Subsets", relation: 'similar_to', pattern: "subset states" },
  ],
  code: python,
  commonChanges: [
    { name: "Overlap table", text: "Precompute the suffix-prefix overlap of every ordered pair first." },
    { name: "Rebuild", text: "Store the previous word for each state, then walk it back to build the string." },
  ],
  patterns: [
    { name: "Mask and last word", text: "The state is which words are used and which one came last." },
    { name: "Maximise overlap", text: "Minimising the length is the same as maximising the total overlap." },
  ],
};
