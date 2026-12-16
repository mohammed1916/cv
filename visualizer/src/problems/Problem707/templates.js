// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: "Reverse Linked List", relation: 'similar_to', pattern: "pointer rewiring along the list" },
  { number: 146, title: "LRU Cache", relation: 'similar_to', pattern: "linked nodes with insert and remove" },
  { number: 622, title: "Design Circular Queue", relation: 'similar_to', pattern: "a data structure with fixed operations" },
];

export const template = {
  category: "Linked list",
  pattern: "Sentinel head and splice",
  templateName: "design-linked-list",
  title: "Design Linked List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Singly or doubly linked", text: "A tail pointer or back links make tail operations faster at the cost of more bookkeeping." },
    { name: "Index checks", text: "Reject indices outside the list before walking." },
  ],
  patterns: [
    { name: "Sentinel node", text: "A dummy head makes inserting and deleting at index 0 use the same code." },
    { name: "Stop before the target", text: "Walk to the node just before the target so you can rewire its next pointer." },
  ],
};
