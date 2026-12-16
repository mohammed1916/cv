// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Union values by prime factors, then compare with the sorted array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1202, title: "Smallest String With Swaps", relation: 'similar_to', pattern: "swap groups with union-find" },
  { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "union-find over shared keys" },
];

export const template = {
  category: "Union-find",
  pattern: "Group by shared prime factors",
  templateName: "shared-factor-dsu",
  title: "GCD sort",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other link rule", text: "Change when two values connect." },
    { name: "Return order", text: "Return the sorted array." },
  ],
  patterns: [
    { name: "Factor union", text: "Join a value with each prime." },
    { name: "Compare groups", text: "Sorted order must stay inside a group." },
  ],
};
