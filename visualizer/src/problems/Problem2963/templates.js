import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Merged intervals and powers of two',
  templateName: 'problem2963-main',
  title: 'Count the Number of Good Partitions',
  similarProblems: [
    { number: 763, title: "Partition Labels", relation: "similar_to", pattern: "cut where each value stays inside one part" },
    { number: 2147, title: "Number of Ways to Divide a Long Corridor", relation: "similar_to", pattern: "count partitions as a product of choices" },
  ],
  code: python,
  commonChanges: [
    { name: "Count of cuts", text: "The answer is 2 to the power of the number of independent gaps minus one." },
    { name: "Return the labels", text: "Return the partition sizes by the greedy last-occurrence method." },
  ],
  patterns: [
    { name: "Merged intervals and powers of two", text: "Merge values whose first and last occurrences overlap into blocks; each boundary between blocks can be cut or not, giving 2^(blocks - 1)." },
    { name: "Last occurrence", text: "Extend each part to the farthest last occurrence of any value in it." },
    { name: "Power of two", text: "If there are c final parts, each of the c - 1 boundaries can be cut or not, so 2^(c-1)." },
  ],
};
