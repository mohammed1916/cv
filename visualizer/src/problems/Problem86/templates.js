// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Two chain partition",
  templateName: "partition-two-chains",
  title: "Partition List",
  similarProblems: [
    { number: 328, title: "Odd Even Linked List", relation: 'similar_to', pattern: "two chain partition" },
    { number: 148, title: "Sort List", relation: 'similar_to', pattern: "two chain partition" },
  ],
  code: python,
  commonChanges: [
    { name: "Three zones", text: "Add a third chain for values equal to the pivot." },
    { name: "Array version", text: "Partition an array in place with two pointers." },
  ],
  patterns: [
    { name: "Two dummies", text: "Use a dummy head for each of the two chains." },
    { name: "Join and end", text: "Link the small tail to the large head and end the large chain with null." },
  ],
};
