// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "monotonic stack" },
  { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "next larger value" },
  { number: 206, title: "Reverse Linked List", relation: 'similar_to', pattern: "linked list traversal" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Keep non-increasing values from the right",
  templateName: "remove-nodes-from-linked-list",
  title: "Remove Nodes From Linked List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Smaller on the right", text: "Flip the comparison to remove nodes with a smaller right value." },
    { name: "Reverse trick", text: "Reverse the list, filter, and reverse back." },
  ],
  patterns: [
    { name: "Stack", text: "Pop smaller values when a larger one arrives." },
    { name: "Rebuild", text: "Link the survivors in order." },
  ],
};
