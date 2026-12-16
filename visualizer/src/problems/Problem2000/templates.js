// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the first match and reverse that segment.
import { python } from './algorithm';

const SIMILAR = [
  { number: 344, title: "Reverse String", relation: 'similar_to', pattern: "in-place reverse" },
  { number: 541, title: "Reverse String II", relation: 'similar_to', pattern: "reverse segments" },
];

export const template = {
  category: "Two pointers",
  pattern: "Find then reverse",
  templateName: "find-reverse-prefix",
  title: "Reverse prefix of word",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Last match", text: "Search from the right." },
    { name: "Suffix", text: "Reverse the end segment." },
  ],
  patterns: [
    { name: "Two pointers", text: "Swap from both ends." },
    { name: "First index", text: "indexOf finds the end." },
  ],
};
