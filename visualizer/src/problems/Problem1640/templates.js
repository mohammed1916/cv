// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: First element lookup.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "lookup table keyed by a value" },
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "pointer walk matching the next expected piece" },
];

export const template = {
  category: "Hash Table",
  pattern: "First element lookup",
  templateName: 'problem1640-main',
  title: "Check Array Formation Through Concatenation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Piece lookup", text: "Key the map by the first element so each step picks one piece." },
    { name: "Failure test", text: "A missing key or a mismatch ends with false." },
  ],
  patterns: [
    { name: "Map by head", text: "Use the first value as a unique key." },
    { name: "Consume in order", text: "Advance the target index by the piece length." },
  ],
};
