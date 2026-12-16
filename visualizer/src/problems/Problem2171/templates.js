// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Remove the fewest beans so every remaining non-empty bag holds the same number.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1481, title: "Least Number of Unique Integers after K Removals", relation: 'similar_to', pattern: "greedy over sorted counts" },
  { number: 1005, title: "Maximize Sum of Array After K Negations", relation: 'similar_to', pattern: "sort then choose" },
  { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "sort then compute" },
];

export const template = {
  category: "Sorting",
  pattern: "Prefix sums over sorted bags",
  templateName: "sorted-target-sweep",
  title: "Removing Minimum Number of Magic Beans",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different cost", text: "Replace the removal count by your cost." },
    { name: "Keep the target bag", text: "Fix a bag as the target first." },
  ],
  patterns: [
    { name: "Sort ascending", text: "Order the bags first." },
    { name: "Sweep targets", text: "Total minus target times the number of bags kept." },
  ],
};
