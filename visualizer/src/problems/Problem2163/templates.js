// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Remove n values to leave 2n whose first-half sum minus second-half sum is as small as possible.
import { python } from './algorithm';

const SIMILAR = [
  { number: 703, title: "Kth Largest Element in a Stream", relation: 'similar_to', pattern: "heap of k values" },
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "heap for the largest k" },
  { number: 295, title: "Find Median from Data Stream", relation: 'similar_to', pattern: "two heaps" },
];

export const template = {
  category: "Heap",
  pattern: "Prefix and suffix heaps",
  templateName: "prefix-suffix-heaps",
  title: "Minimum Difference in Sums After Removal of Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Maximise difference", text: "Swap which heap tracks smallest and largest." },
    { name: "Different counts", text: "Use another size for each side." },
  ],
  patterns: [
    { name: "Prefix heap", text: "Max-heap of the n smallest so far." },
    { name: "Suffix heap", text: "Min-heap of the n largest from the right." },
  ],
};
