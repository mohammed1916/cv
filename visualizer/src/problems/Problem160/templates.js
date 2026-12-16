// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 141, title: "Linked List Cycle", relation: "similar_to", pattern: "pointers on a list" },
  { number: 142, title: "Linked List Cycle II", relation: "similar_to", pattern: "find a meeting point" },
  { number: 234, title: "Palindrome Linked List", relation: "similar_to", pattern: "two-pointer work on lists" },
];

export const template = {
  category: "Two pointers",
  pattern: "Swap heads at the end",
  templateName: "list-intersection-swap",
  title: "Intersection of Two Linked Lists",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Hash set", text: "Store visited nodes of one list and scan the other; this uses extra memory." },
    { name: "Length difference", text: "Advance the longer list by the length difference before walking together." },
  ],
  patterns: [
    { name: "Equal travel", text: "Both pointers cover a plus b nodes, so they align at the shared tail." },
    { name: "Compare references", text: "Compare node identity, not values." },
  ],
};
