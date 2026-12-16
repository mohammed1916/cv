// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union find",
  pattern: "Sort by time and union",
  templateName: "problem1101-sort-by-time-and-union",
  title: "The earliest moment when everyone becomes friends",
  similarProblems: [
    { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union find edges" },
    { number: 323, title: "Number of Connected Components in an Undirected Graph", relation: 'similar_to', pattern: "count components" },
  ],
  code: python,
  commonChanges: [
    { name: "Components", text: "Stop when one component remains." },
    { name: "Never joined", text: "Return minus one if more than one component is left." },
  ],
  patterns: [
    { name: "Sort logs", text: "Process events in time order." },
    { name: "Union find", text: "Merge groups and count components." },
  ],
};
