// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Reorder the array so positive and negative numbers alternate while each sign keeps its original order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 922, title: "Sort Array By Parity II", relation: 'similar_to', pattern: "alternate by a property" },
  { number: 905, title: "Sort Array By Parity", relation: 'similar_to', pattern: "split by a property" },
  { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "partition by category" },
];

export const template = {
  category: "Two pointers",
  pattern: "Two write pointers",
  templateName: "two-write-pointers",
  title: "Rearrange Array Elements by Sign",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start with negative", text: "Swap the starting parity." },
    { name: "Unequal counts", text: "Append the leftovers after the alternating part." },
  ],
  patterns: [
    { name: "Two queues", text: "One pointer per sign." },
    { name: "Step by two", text: "Advance each write index by two." },
  ],
};
