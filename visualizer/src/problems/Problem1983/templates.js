// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track the running difference and remember its first position.
import { python } from './algorithm';

const SIMILAR = [
  { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "first occurrence of a running balance" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums with a map" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Running difference with first position",
  templateName: "difference-first-seen",
  title: "Widest equal-sum pair",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counts instead of width", text: "Count the equal ranges." },
    { name: "More arrays", text: "Track a vector of differences." },
  ],
  patterns: [
    { name: "First seen", text: "Keep the earliest index for each difference." },
    { name: "Running difference", text: "Add nums1 minus nums2 each step." },
  ],
};
