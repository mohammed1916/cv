// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: "Reverse Linked List", relation: "similar_to", pattern: "pointer walk over linked nodes" },
  { number: 430, title: "Flatten a Multilevel Doubly Linked List", relation: "similar_to", pattern: "doubly linked traversal" },
];

export const template = {
  category: 'Linked List',
  pattern: 'Walk to the head, then forward',
  templateName: 'problem3263-main',
  title: 'Convert Doubly Linked List to Array I',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any node", text: "The input may be any node, so first walk to the head using the previous pointers." },
    { name: "Reverse", text: "Walk to the tail and read backward for the reverse array." },
    { name: "Cycle", text: "Guard against a cycle by tracking visited nodes." },
  ],
  patterns: [
    { name: "Walk back", text: "Follow the previous pointers until none remain." },
    { name: "Walk forward", text: "Collect values following the next pointers." },
  ],
};
