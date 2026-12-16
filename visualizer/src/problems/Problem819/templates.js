// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 692, title: "Top K Frequent Words", relation: 'similar_to', pattern: "rank words by frequency" },
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "count then choose the most frequent" },
  { number: 811, title: "Subdomain Visit Count", relation: 'similar_to', pattern: "accumulate counts in a map" },
];

export const template = {
  category: "Hash map",
  pattern: "Tokenize and count",
  templateName: "most-common-word",
  title: "Most Common Word",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Banned set", text: "Put banned words in a set for constant-time skipping." },
    { name: "Top one or top k", text: "Keep a running best, or use a heap for k." },
  ],
  patterns: [
    { name: "Normalise first", text: "Lowercase and strip punctuation before counting." },
    { name: "Count and track best", text: "Update the map and the best word in one pass." },
  ],
};
