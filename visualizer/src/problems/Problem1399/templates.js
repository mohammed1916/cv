// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count items per key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 202, title: "Happy Number", relation: "similar_to", pattern: "digit sums" },
  { number: 258, title: "Add Digits", relation: "similar_to", pattern: "repeated digit sum" },
  { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "group by a derived key" },
];

export const template = {
  category: "Group by Key",
  pattern: "Count items per key",
  templateName: "count-items-per-key",
  title: "Count Largest Group",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Group by another feature." },
    { name: "Result", text: "Return the largest size instead of the count." },
  ],
  patterns: [
    { name: "Hash by key", text: "A count map holds the group sizes." },
    { name: "Maximum frequency", text: "Compare the counts to the highest." },
  ],
};
