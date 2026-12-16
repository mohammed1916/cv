// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the values that appear exactly once and have no neighbouring integer in the array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "value that appears once" },
  { number: 128, title: "Longest Consecutive Sequence", relation: 'similar_to', pattern: "neighbour lookup with a set" },
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "frequency check" },
];

export const template = {
  category: "Hash table",
  pattern: "Counts and neighbours",
  templateName: "count-and-neighbour",
  title: "Find All Lonely Numbers in the Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Wider gap", text: "Check a wider neighbourhood." },
    { name: "Sorted version", text: "Sort and compare adjacent values." },
  ],
  patterns: [
    { name: "Frequency map", text: "Count occurrences first." },
    { name: "Neighbour lookup", text: "Check x minus one and x plus one in the map." },
  ],
};
