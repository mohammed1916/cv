// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: suffix hash prefix key.
import { python } from './algorithm'

const SIMILAR = [
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: 'similar_to', pattern: "same suffix hash prefix key idea" },
  { number: 211, title: "Design Add and Search Words Data Structure", relation: 'similar_to', pattern: "same suffix hash prefix key idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Suffix hash prefix key",
  templateName: "combined-key-lookup",
  title: "Prefix and Suffix Search",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key shape", text: "Join suffix and prefix with a separator so keys stay unique." },
    { name: "Index rule", text: "A later word overwrites an earlier one so the largest index stays." },
  ],
  patterns: [
    { name: "Precompute", text: "Build all keys once at setup." },
    { name: "Trie alternative", text: "Insert suffix hash word forms into a trie." },
  ],
};
