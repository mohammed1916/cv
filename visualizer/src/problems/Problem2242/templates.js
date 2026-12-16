// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1584, title: "Min Cost to Connect All Points", relation: 'similar_to', pattern: "choose edges by weight" },
  { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "reason about pairs of edges" },
  { number: 1631, title: "Path With Minimum Effort", relation: 'similar_to', pattern: "best path in a graph" },
];

export const template = {
  category: "Graph",
  pattern: "Keep top neighbours per node",
  templateName: "maximum-score-of-a-node-sequence",
  title: "Maximum Score of a Node Sequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longer paths", text: "Longer paths need a search or dynamic programming." },
    { name: "Top few", text: "Keep the best three neighbours per node." },
  ],
  patterns: [
    { name: "Middle edge", text: "Try each edge as the middle pair of the four nodes." },
    { name: "Distinct nodes", text: "Check that the two neighbours picked are different." },
  ],
};
