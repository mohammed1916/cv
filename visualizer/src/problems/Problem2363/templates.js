// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Hash totals then sort',
  templateName: 'problem2363-main',
  title: 'Merge Similar Items',
  similarProblems: [
    { number: 2570, title: "Merge Two 2D Arrays by Summing Values", relation: "similar_to", pattern: "add weights by key" },
    { number: 451, title: "Sort Characters By Frequency", relation: "similar_to", pattern: "totals in a hash map read back in order" },
  ],
  code: python,
  commonChanges: [
    { name: "Sort order", text: "Sort by value ascending as stated; swap the key to sort by total instead." },
    { name: "Three lists", text: "To merge more lists, add them all into the same map." },
  ],
  patterns: [
    { name: "Sum by value", text: "Add each weight to the total for its value." },
    { name: "Sorted output", text: "Read the keys in sorted order to build the answer." },
  ],
};
