import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Binary Indexed Tree",
  pattern: "Right sweep with sorted shelves",
  templateName: "count-smaller-elements-with-opposite-parity",
  title: "Count Smaller Elements With Opposite Parity",
  similarProblems: [
    { number: 315, title: "Count of Smaller Numbers After Self", relation: "variation_of", pattern: "count smaller values to the right of each index" },
    { number: 493, title: "Reverse Pairs", relation: "similar_to", pattern: "count later elements by order with a sorted structure" },
    { number: 912, title: "Sort an Array", relation: "similar_to", pattern: "ordered data used for counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Same parity", text: "Count later smaller values in the same shelf instead of the opposite one." },
    { name: "Larger values", text: "Count later larger values with bisect_right and the length." },
    { name: "Faster insertion", text: "Use a Fenwick tree over compressed values for guaranteed O(log n) inserts." },
  ],
  patterns: [
    { name: "Scan from the right", text: "Each shelf holds the later values of one parity in sorted order." },
    { name: "Binary search the other shelf", text: "The count of strictly smaller opposite-parity values is the insertion point." },
  ],
};
