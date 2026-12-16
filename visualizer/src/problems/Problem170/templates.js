// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "the static version" },
  { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: "similar_to", pattern: "two pointers on sorted data" },
  { number: 653, title: "Two Sum IV - Input is a BST", relation: "similar_to", pattern: "search a pair in a tree" },
];

export const template = {
  category: "Design",
  pattern: "Frequency map",
  templateName: "two-sum-design",
  title: "Two Sum III - Data structure Design",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fast add or fast find", text: "Keep a sorted list for fast find with two pointers, or a map for fast add." },
    { name: "Duplicates", text: "The map stores counts so the same value can be used twice." },
  ],
  patterns: [
    { name: "Complement lookup", text: "For each stored value ask if target minus value exists." },
    { name: "Count for same value", text: "When the complement equals the value, its count must be at least two." },
  ],
};
