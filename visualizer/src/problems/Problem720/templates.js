// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: buildable prefix chain.
import { python } from './algorithm'

const SIMILAR = [
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: 'similar_to', pattern: "same buildable prefix chain idea" },
  { number: 648, title: "Replace Words", relation: 'similar_to', pattern: "same buildable prefix chain idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Buildable prefix chain",
  templateName: "prefix-set-sort",
  title: "Longest Word in Dictionary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Tie break", text: "Sorting alphabetically makes the first longest word the answer." },
    { name: "Data structure", text: "A trie or a hash set both check prefix presence." },
  ],
  patterns: [
    { name: "Sort by order", text: "Process shorter prefixes before longer words." },
    { name: "Set of accepted words", text: "Add a word only when its one-shorter prefix is already there." },
  ],
};
