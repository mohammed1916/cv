// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Report the locations in rank order, one more each time a get is asked, while new locations keep joining.
import { python } from './algorithm';

const SIMILAR = [
  { number: 703, title: "Kth Largest Element in a Stream", relation: 'similar_to', pattern: "keep the k-th largest as values arrive" },
  { number: 295, title: "Find Median from Data Stream", relation: 'similar_to', pattern: "split into two heaps" },
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "heap by a ranking key" },
];

export const template = {
  category: "Design",
  pattern: "Two heaps around a rank pointer",
  templateName: "two-heap-rank",
  title: "Sequentially Ordinal Rank Tracker",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Descending ranks", text: "Flip the heap order so the lowest rank comes first." },
    { name: "Rank by position", text: "Keep a sorted list and an index instead of heaps." },
  ],
  patterns: [
    { name: "Two heaps", text: "One heap holds the returned ones, the other the rest." },
    { name: "Move one element", text: "A get moves one element from the waiting heap to the returned heap." },
  ],
};
