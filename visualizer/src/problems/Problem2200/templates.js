// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Return every index within distance k of some position holding the key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 219, title: "Contains Duplicate II", relation: 'similar_to', pattern: "indices within a distance" },
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "look for a partner value" },
  { number: 220, title: "Contains Duplicate III", relation: 'similar_to', pattern: "nearby values and positions" },
];

export const template = {
  category: "Scan",
  pattern: "Windows around keys",
  templateName: "key-windows",
  title: "Find All K-Distant Indices in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "One-sided", text: "Only count indices after the key." },
    { name: "Return count", text: "Return the number of indices." },
  ],
  patterns: [
    { name: "Window per key", text: "Each key marks a range of indices." },
    { name: "Avoid duplicates", text: "Keep a pointer past the last marked index." },
  ],
};
