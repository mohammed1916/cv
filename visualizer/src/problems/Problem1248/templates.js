// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding Window",
  pattern: "Exactly k as at most difference",
  templateName: "problem1248-main",
  title: "Count Number of Nice Subarrays",
  similarProblems: [
    {
      "number": 560,
      "title": "Subarray Sum Equals K",
      "relation": "similar_to",
      "pattern": "counting subarrays by a running total"
    },
    {
      "number": 930,
      "title": "Binary Subarrays With Sum",
      "relation": "similar_to",
      "pattern": "exactly k via at most"
    }
  ],
  code: python,
  commonChanges: [
    { name: "At most form", text: "Compute at most k minus at most k minus one." },
    { name: "Prefix count form", text: "Count prefixes with a given odd count in a map." },
  ],
  patterns: [
    { name: "Reduce to odd or even", text: "Replace each value by a bit marking odd numbers." },
    { name: "Gap multiplication", text: "Multiply the gaps on both sides of a group of k odds." },
  ],
};
