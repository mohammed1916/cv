// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the most distinct flavours you can keep after giving away one block of k candies.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "window with counts" },
  { number: 76, title: "Minimum Window Substring", relation: 'similar_to', pattern: "window with a count table" },
  { number: 904, title: "Fruit Into Baskets", relation: 'similar_to', pattern: "distinct counts in a window" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window with counts",
  templateName: "window-counts",
  title: "Number of Unique Flavors After Sharing K Candies",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Remove several blocks", text: "Track counts per block and try pairs." },
    { name: "Maximise removed", text: "Flip the comparison to count what leaves." },
  ],
  patterns: [
    { name: "Count table", text: "Keep how many of each flavour is left outside." },
    { name: "Distinct total", text: "Update the distinct total when a count reaches or leaves zero." },
  ],
};
