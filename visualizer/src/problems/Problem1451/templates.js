// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Stable sort by key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 937, title: "Reorder Data in Log Files", relation: 'similar_to', pattern: "a custom sort key with stable order" },
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: 'similar_to', pattern: "sorting by a computed key" },
  { number: 451, title: "Sort Characters By Frequency", relation: 'similar_to', pattern: "ordering items by a count" },
];

export const template = {
  category: "Sorting",
  pattern: "Stable sort by key",
  templateName: "stable-sort-key",
  title: "Rearrange Words in a Sentence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sort key", text: "Replace the length with another key such as vowel count." },
    { name: "Descending", text: "Reverse the key order while keeping stability." },
  ],
  patterns: [
    { name: "Stable sort", text: "A stable sort preserves the order of equal keys." },
    { name: "Join and fix", text: "Join the words and fix the capital at the end." },
  ],
};
