// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "count connected groups" },
  { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "merge items that share a link" },
  { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union find on pairs" },
];

export const template = {
  category: "Union find",
  pattern: "Group by similarity",
  templateName: "similar-string-groups",
  title: "Similar String Groups",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Similarity test", text: "Swap rule here; change to anagram or edit-distance tests." },
    { name: "Union or search", text: "Use union find or a graph search to count groups." },
  ],
  patterns: [
    { name: "Pairwise check", text: "Test every pair of strings for similarity." },
    { name: "Count components", text: "Each remaining root is one group." },
  ],
};
