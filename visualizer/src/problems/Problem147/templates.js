// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 148, title: "Sort List", relation: "similar_to", pattern: "faster list sort by merging" },
  { number: 21, title: "Merge Two Sorted Lists", relation: "similar_to", pattern: "join two sorted lists" },
  { number: 86, title: "Partition List", relation: "similar_to", pattern: "relink nodes around a pivot" },
];

export const template = {
  category: "Sorting",
  pattern: "Insertion into a sorted prefix",
  templateName: "list-insertion-sort",
  title: "Insertion Sort List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Search start", text: "Restart from a dummy head each time, or keep the tail to speed up sorted input." },
    { name: "Stability", text: "Insert after equal values to keep equal items in order." },
  ],
  patterns: [
    { name: "Dummy head", text: "A dummy node removes the special case of inserting at the front." },
    { name: "Splice", text: "Relink next pointers instead of moving values." },
  ],
};
