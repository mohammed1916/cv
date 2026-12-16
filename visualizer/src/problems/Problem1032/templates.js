// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Design",
  pattern: "Reversed-word trie",
  templateName: "problem1032-reversed-word-trie",
  title: "Stream of Characters",
  similarProblems: [
    { number: 208, title: "Implement Trie (Prefix Tree)", relation: 'similar_to', pattern: "trie operations" },
    { number: 211, title: "Design Add and Search Words Data Structure", relation: 'similar_to', pattern: "trie lookup" },
    { number: 212, title: "Word Search II", relation: 'similar_to', pattern: "trie of words" },
  ],
  code: python,
  commonChanges: [
    { name: "Reverse", text: "Insert words reversed so matching starts at the newest letter." },
    { name: "Buffer", text: "Keep recent letters up to the longest word length." },
  ],
  patterns: [
    { name: "Trie of reversed words", text: "Walk the trie from the latest letter backwards." },
    { name: "Early stop", text: "Stop at a word end or when no branch is left." },
  ],
};
