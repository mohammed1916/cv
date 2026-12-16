// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Subtree XOR over edge pairs',
  templateName: 'approach-subtree-xor-over-edge-pairs',
  title: 'Minimum Score After Removals on a Tree',
  similarProblems: [
    { number: 834, title: "Sum of Distances in Tree", relation: "similar_to", pattern: "compute and reuse subtree aggregates" },
    { number: 1519, title: "Number of Nodes in the Sub-Tree With the Same Label", relation: "similar_to", pattern: "combine child results into a parent" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Ancestor test", text: "Use entry and exit times so ancestor checks take constant time." },
    { name: "Different score", text: "Change the final score formula but keep the three-part xor split." },
  ],
  patterns: [
    { name: "Subtree xor", text: "Compute the xor of every subtree once with a DFS." },
    { name: "Three parts", text: "For each edge pair, either one edge is inside the other subtree or they are in different branches; each case gives its own three xor values." },
  ],
};
