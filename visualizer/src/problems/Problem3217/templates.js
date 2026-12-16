// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 203, title: "Remove Linked List Elements", relation: "similar_to", pattern: "delete nodes whose value matches a rule" },
  { number: 82, title: "Remove Duplicates from Sorted List II", relation: "similar_to", pattern: "delete nodes with a dummy head" },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "delete-nodes-from-linked-list-present-in-array",
  title: "Delete Nodes From Linked List Present in Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Large set", text: "Store the array values in a set so each node check takes constant time." },
    { name: "Different rule", text: "Delete by position, or by a range, instead of by membership." },
    { name: "Dummy head", text: "Use a dummy head node so the real head can also be deleted." },
  ],
  patterns: [
    { name: "Set lookup", text: "Put the values to delete in a set and test each node against it." },
    { name: "Relink around", text: "Keep a previous pointer and link it to the next kept node." },
  ],
};
