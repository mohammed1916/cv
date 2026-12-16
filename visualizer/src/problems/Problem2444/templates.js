// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 713, title: "Subarray Product Less Than K", relation: 'similar_to', pattern: "count windows by their right end" },
  { number: 992, title: "Subarrays with K Different Integers", relation: 'similar_to', pattern: "count windows with a condition" },
  { number: 1248, title: "Count Number of Nice Subarrays", relation: 'similar_to', pattern: "count windows meeting a rule" },
];

export const template = {
  category: "Sliding window",
  pattern: "Latest positions of min, max and a bad value",
  templateName: "count-subarrays-with-fixed-bounds",
  title: "Count Subarrays With Fixed Bounds",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "One bound", text: "Drop one of the bounds for a simpler count." },
    { name: "Different rule", text: "Replace the min and max test with another condition." },
  ],
  patterns: [
    { name: "Three markers", text: "Track the last minK, last maxK and last out-of-range indexes." },
    { name: "Add choices", text: "At each end, add the starts between the bad index and the smaller marker." },
  ],
};
