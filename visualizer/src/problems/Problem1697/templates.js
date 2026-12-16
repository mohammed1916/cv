// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Offline sorted union.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1202, title: "Smallest String With Swaps", relation: 'similar_to', pattern: "union find components" },
  { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "union similar groups" },
];

export const template = {
  category: "Union Find",
  pattern: "Offline sorted union",
  templateName: 'problem1697-main',
  title: "Checking Existence of Edge Length Limited Paths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strictness", text: "Use less than or at most for the limit." },
    { name: "Offline", text: "Restore the original query order after sorting." },
  ],
  patterns: [
    { name: "Sort and merge", text: "Add edges when the limit grows." },
    { name: "Root compare", text: "Same root means connected." },
  ],
};
