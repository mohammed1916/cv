// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding Window",
  pattern: "At most k minus at most k - 1",
  templateName: "problem992-at-most-k-minus-at-most-k-1",
  title: "Subarrays with K Different Integers",
  similarProblems: [
    { number: 340, title: "Longest Substring with At Most K Distinct Characters", relation: 'similar_to', pattern: "window with a distinct count" },
    { number: 904, title: "Fruit Into Baskets", relation: 'similar_to', pattern: "window with two types" },
    { number: 713, title: "Subarray Product Less Than K", relation: 'similar_to', pattern: "count subarrays by window" },
  ],
  code: python,
  commonChanges: [
    { name: "Bound", text: "Count with at most k, then subtract the count with at most k - 1." },
    { name: "Window counter", text: "Keep a map of counts and a distinct total." },
  ],
  patterns: [
    { name: "Count windows ending here", text: "Each right end adds r - l + 1 subarrays." },
    { name: "Shrink on excess", text: "Move the left side when the distinct count passes the bound." },
  ],
};
