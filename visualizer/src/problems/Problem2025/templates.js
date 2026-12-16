// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count splits for each possible changed position.
import { python } from './algorithm';

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums with a map" },
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "equal left and right sums" },
];

export const template = {
  category: "Prefix sums with hashing",
  pattern: "Differences of prefix sums",
  templateName: "prefix-difference-count",
  title: "Partition ways",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "No change", text: "Skip the replacement." },
    { name: "Several changes", text: "Allow more changes." },
  ],
  patterns: [
    { name: "Left and right counts", text: "Two maps." },
    { name: "Shift by change", text: "The change moves one side." },
  ],
};
