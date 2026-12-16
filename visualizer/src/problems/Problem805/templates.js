// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "subset sum with a target derived from the total" },
  { number: 494, title: "Target Sum", relation: 'similar_to', pattern: "count or reach a target by choosing signs or subsets" },
  { number: 1049, title: "Last Stone Weight II", relation: 'similar_to', pattern: "split into two groups with balanced sums" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Subset sum per size",
  templateName: "split-array-with-same-average",
  title: "Split Array With Same Average",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target sum", text: "Equal averages mean a size-k subset has sum total times k over n." },
    { name: "Storage", text: "Use a set of sums per size, or a bitmask, to keep memory small." },
  ],
  patterns: [
    { name: "Size and sum together", text: "Track both the number of items and the reachable sums." },
    { name: "Divisibility pruning", text: "Skip sizes where total times k is not divisible by n." },
  ],
};
