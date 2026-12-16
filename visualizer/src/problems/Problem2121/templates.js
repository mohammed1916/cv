// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// For each position, add up the distances to every other position with the same value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1685, title: "Sum of Absolute Differences in a Sorted Array", relation: 'similar_to', pattern: "distance sums with prefix sums" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums with a map" },
  { number: 238, title: "Product of Array Except Self", relation: 'similar_to', pattern: "left and right accumulations" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Prefix sums within each group",
  templateName: "group-prefix-sums",
  title: "Intervals Between Identical Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Squared distance", text: "Track a second prefix sum of squares." },
    { name: "Different grouping", text: "Group by another key such as remainder." },
  ],
  patterns: [
    { name: "Group positions", text: "Collect the indices of each value first." },
    { name: "Left and right totals", text: "Combine the sum of distances to earlier and later indices." },
  ],
};
