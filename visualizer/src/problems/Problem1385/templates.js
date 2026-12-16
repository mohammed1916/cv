// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Nearest neighbor in a sorted list.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: "Binary Search", relation: "similar_to", pattern: "search a sorted list" },
  { number: 349, title: "Intersection of Two Arrays", relation: "similar_to", pattern: "compare two lists" },
  { number: 2300, title: "Successful Pairs of Spells and Potions", relation: "similar_to", pattern: "sort one side and binary search for each" },
];

export const template = {
  category: "Binary Search",
  pattern: "Nearest neighbor in a sorted list",
  templateName: "nearest-neighbor-in-a-sorted-list",
  title: "Find the Distance Value Between Two Arrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Count those that do have a close value instead." },
    { name: "Method", text: "Two pointers also work on both sorted lists." },
  ],
  patterns: [
    { name: "Sort once", text: "Sorting makes each lookup fast." },
    { name: "Check both neighbors", text: "The closest value is just before or after the insertion point." },
  ],
};
