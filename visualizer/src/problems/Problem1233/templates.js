// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Strings",
  pattern: "Sort then prefix check",
  templateName: "problem1233-main",
  title: "Remove Sub-Folders from the Filesystem",
  similarProblems: [
    {
      "number": 1268,
      "title": "Search Suggestions System",
      "relation": "similar_to",
      "pattern": "sorted strings and prefixes"
    },
    {
      "number": 208,
      "title": "Implement Trie (Prefix Tree)",
      "relation": "similar_to",
      "pattern": "prefix structure"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Trie version", text: "A trie marks folder ends and stops descending at the first marked end." },
    { name: "Set version", text: "Check every ancestor of a path in a set of folders." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorting puts each parent just before its descendants." },
    { name: "Slash boundary", text: "Test the prefix with a trailing slash so near names do not match." },
  ],
};
