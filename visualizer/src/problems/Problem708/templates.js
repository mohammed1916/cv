// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 21, title: "Merge Two Sorted Lists", relation: 'similar_to', pattern: "insert values into sorted order by comparing neighbours" },
  { number: 141, title: "Linked List Cycle", relation: 'similar_to', pattern: "walk around a cyclic list safely" },
  { number: 147, title: "Insertion Sort List", relation: 'similar_to', pattern: "insert one value into a sorted list" },
];

export const template = {
  category: "Linked list",
  pattern: "Find the gap on a cycle",
  templateName: "insert-into-a-sorted-circular-linked-list",
  title: "Insert into a Sorted Circular Linked List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Stopping rule", text: "Stop after one full lap so a list of equal values does not loop forever." },
    { name: "Empty list", text: "Create a one-node cycle pointing to itself." },
  ],
  patterns: [
    { name: "Fits between neighbours", text: "A value fits where prev <= value <= next." },
    { name: "Wrap point", text: "At the max-to-min boundary, a value above the max or below the min belongs there." },
  ],
};
