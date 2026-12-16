// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build the set of reachable sums row by row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "reachable sums" },
  { number: 494, title: "Target Sum", relation: 'similar_to', pattern: "choices per element to reach a total" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Reachable sums set",
  templateName: "reachable-sum-set",
  title: "Closest total to a target",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Exact target", text: "Return whether the target is reachable." },
    { name: "Larger values", text: "Prune sums over the target." },
  ],
  patterns: [
    { name: "Bitset of sums", text: "A bitset holds reachable sums." },
    { name: "Cap at target", text: "Sums above the target can be pruned past the first overshoot." },
  ],
};
