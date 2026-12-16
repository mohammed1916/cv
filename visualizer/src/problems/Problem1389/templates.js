// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Insert at an index.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1470, title: "Shuffle the Array", relation: "similar_to", pattern: "build a new array by position" },
  { number: 1920, title: "Build Array from Permutation", relation: "similar_to", pattern: "index-based array construction" },
  { number: 1431, title: "Kids With the Greatest Number of Candies", relation: "similar_to", pattern: "single pass array building" },
];

export const template = {
  category: "Simulation",
  pattern: "Insert at an index",
  templateName: "insert-at-an-index",
  title: "Create Target Array in the Given Order",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Insertion", text: "Use a linked list to avoid shifting." },
    { name: "Reverse", text: "Build from the end to avoid shifts." },
  ],
  patterns: [
    { name: "Shift on insert", text: "Elements move right to make room." },
    { name: "Order matters", text: "Later inserts shift earlier ones." },
  ],
};
