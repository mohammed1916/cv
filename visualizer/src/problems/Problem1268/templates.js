// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Strings",
  pattern: "Sorted prefix lookup",
  templateName: "problem1268-main",
  title: "Search Suggestions System",
  similarProblems: [
    {
      "number": 208,
      "title": "Implement Trie (Prefix Tree)",
      "relation": "similar_to",
      "pattern": "prefix structure"
    },
    {
      "number": 14,
      "title": "Longest Common Prefix",
      "relation": "similar_to",
      "pattern": "shared prefixes"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Binary search", text: "Binary search the sorted list for the first match of each prefix." },
    { name: "Trie", text: "Store each word in a trie and keep three suggestions per node." },
  ],
  patterns: [
    { name: "Sort once", text: "Sorted words with a shared prefix sit next to each other." },
    { name: "Prefix grows", text: "Each typed letter narrows the candidate set." },
  ],
};
