// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Merge each run between zero delimiters into one node holding the run's sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: "Reverse Linked List", relation: 'similar_to', pattern: "rebuild a list by pointers" },
  { number: 21, title: "Merge Two Sorted Lists", relation: 'similar_to', pattern: "build a result list" },
  { number: 83, title: "Remove Duplicates from Sorted List", relation: 'similar_to', pattern: "compress runs" },
];

export const template = {
  category: "Linked list",
  pattern: "Accumulate until a delimiter",
  templateName: "accumulate-until-zero",
  title: "Merge Nodes in Between Zeros",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Product", text: "Multiply instead of sum." },
    { name: "Different delimiter", text: "Change the marker value." },
  ],
  patterns: [
    { name: "Running sum", text: "Add until the marker." },
    { name: "Emit on marker", text: "Write the node and reset the sum." },
  ],
};
