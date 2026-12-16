import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Bucket by prefix",
  templateName: "number-of-prefix-connected-groups",
  title: "Number of Prefix Connected Groups",
  similarProblems: [
    { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "bucket items by a derived key" },
    { number: 14, title: "Longest Common Prefix", relation: "similar_to", pattern: "work with shared prefixes of strings" },
    { number: 208, title: "Implement Trie (Prefix Tree)", relation: "similar_to", pattern: "group words by their prefixes" },
  ],
  code: python,
  commonChanges: [
    { name: "Suffix groups", text: "Key the buckets by the last k letters instead of the first." },
    { name: "Minimum group size", text: "Change the size threshold from two to the statement bound." },
    { name: "Count words", text: "Add the sizes of the qualifying buckets instead of counting buckets." },
  ],
  patterns: [
    { name: "Key is the prefix", text: "Words with the same first k letters share one bucket; shorter words are skipped." },
    { name: "Count big buckets", text: "Only buckets holding at least two words form a group." },
  ],
};
