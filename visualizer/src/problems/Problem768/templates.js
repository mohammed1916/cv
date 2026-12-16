// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: chunk maxima.
import { python } from './algorithm'

const SIMILAR = [
  { number: 769, title: "Max Chunks To Make Sorted", relation: 'similar_to', pattern: "same chunk maxima idea" },
  { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "same chunk maxima idea" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Chunk maxima",
  templateName: "chunk-max-stack",
  title: "Max Chunks To Make Sorted II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Merge rule", text: "A smaller value merges all chunks with a larger maximum." },
    { name: "Prefix versus suffix", text: "Compare prefix maximum with suffix minimum." },
  ],
  patterns: [
    { name: "Stack of maxima", text: "Each entry is the top value of one chunk." },
    { name: "Count at end", text: "Stack size is the chunk count." },
  ],
};
