// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Serialize each subtree, count repeats, then keep the unique ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 652, title: "Find Duplicate Subtrees", relation: 'similar_to', pattern: "serialises subtrees to find repeats" },
  { number: 609, title: "Find Duplicate File in System", relation: 'similar_to', pattern: "groups items by a shared key" },
];

export const template = {
  category: "Tree hashing",
  pattern: "Subtree serialisation",
  templateName: "subtree-serialize",
  title: "Remove duplicate folder structures",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count threshold", text: "Delete only when a subtree repeats at least three times, by changing the count test." },
    { name: "Return form", text: "Return the surviving folders as a tree rather than paths." },
  ],
  patterns: [
    { name: "Sorted children", text: "Sort children so equal subtrees give equal strings." },
    { name: "Mark then collect", text: "Mark duplicates first, then walk the tree again." },
  ],
};
