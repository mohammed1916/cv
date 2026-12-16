// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 705, title: "Design HashSet", relation: 'similar_to', pattern: "same buckets storing keys only" },
  { number: 146, title: "LRU Cache", relation: 'similar_to', pattern: "map plus ordering to evict old entries" },
  { number: 380, title: "Insert Delete GetRandom O(1)", relation: 'similar_to', pattern: "constant-time map and array design" },
];

export const template = {
  category: "Design",
  pattern: "Chained hash buckets with values",
  templateName: "design-hashmap",
  title: "Design HashMap",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Missing key", text: "Decide what get returns for a missing key; here it is -1." },
    { name: "Update rule", text: "A put on an existing key overwrites in place instead of appending." },
  ],
  patterns: [
    { name: "Hash then scan", text: "The hash picks one bucket, and only that chain is scanned." },
    { name: "Overwrite in place", text: "Search for the key first so each key owns exactly one pair." },
  ],
};
