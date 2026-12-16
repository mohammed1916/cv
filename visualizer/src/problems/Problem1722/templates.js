// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Group then multiset match.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1202, title: "Smallest String With Swaps", relation: 'similar_to', pattern: "union and reorder within groups" },
  { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "union related items" },
];

export const template = {
  category: "Union Find",
  pattern: "Group then multiset match",
  templateName: 'problem1722-main',
  title: "Minimize Hamming Distance After Swap Operations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Match", text: "Use counters per group." },
    { name: "Cost", text: "Count unmatched values." },
  ],
  patterns: [
    { name: "Components", text: "Swaps connect indices." },
    { name: "Counter per group", text: "Multiset matches." },
  ],
};
