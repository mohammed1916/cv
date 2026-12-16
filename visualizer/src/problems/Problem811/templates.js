// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 929, title: "Unique Email Addresses", relation: 'similar_to', pattern: "normalise strings before using a set" },
  { number: 819, title: "Most Common Word", relation: 'similar_to', pattern: "count words in a map" },
  { number: 49, title: "Group Anagrams", relation: 'similar_to', pattern: "group strings by a key" },
];

export const template = {
  category: "Hash map",
  pattern: "Count by key suffix",
  templateName: "subdomain-visit-count",
  title: "Subdomain Visit Count",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key to count", text: "Credit each dot-separated suffix, not only the full domain." },
    { name: "Output order", text: "Return the map entries as strings in any order." },
  ],
  patterns: [
    { name: "Split on first space", text: "Separate the count from the domain once." },
    { name: "Walk suffixes", text: "Take the domain and every suffix after a dot." },
  ],
};
