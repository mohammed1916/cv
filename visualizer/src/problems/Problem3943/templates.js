import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Frequency table with range updates",
  templateName: "frequency-pair-update",
  title: "Number of pairs after increments",
  similarProblems: [
    { number: 1512, title: "Number of Good Pairs", relation: "similar_to", pattern: "count pairs with a frequency table" },
    { number: 1, title: "Two Sum", relation: "similar_to", pattern: "find partners by looking up a target minus a value" },
    { number: 1865, title: "Finding Pairs With a Certain Sum", relation: "similar_to", pattern: "two arrays, updates on one, sum queries on pairs" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster range update", text: "Use a difference array or a Fenwick tree if the updates are many and only a few values are read." },
    { name: "Count instead of list", text: "Count pairs with a sum at most a bound with sorted arrays." },
    { name: "Update the first array", text: "Update nums1 and keep the frequency table on nums1 instead." },
  ],
  patterns: [
    { name: "Build the table per query", text: "Count nums2 values in a table, then look up target - a for each nums1 value." },
    { name: "Direct update", text: "Add the value to each index in the range of nums2." },
  ],
};
