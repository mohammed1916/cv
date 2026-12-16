// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: forward match, backward tighten.
import { python } from './algorithm'

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: 'similar_to', pattern: "same forward match, backward tighten idea" },
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "same forward match, backward tighten idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Forward match, backward tighten",
  templateName: "window-subsequence",
  title: "Minimum Window Subsequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Subsequence versus substring", text: "Order matters here, so a counter map is not enough." },
    { name: "Tie rule", text: "Prefer the leftmost shortest window." },
  ],
  patterns: [
    { name: "Two passes per window", text: "Find the end going forward, then the best start going backward." },
    { name: "Table version", text: "The dp cell stores the latest start that matches the prefix." },
  ],
};
