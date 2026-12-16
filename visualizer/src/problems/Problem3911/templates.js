import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Skip removed evens",
  templateName: "range-kth-select",
  title: "K-th smallest remaining even integer in subarray queries",
  similarProblems: [
    { number: 1539, title: "Kth Missing Positive Number", relation: "similar_to", pattern: "the kth value that is not in a list" },
    { number: 215, title: "Kth Largest Element in an Array", relation: "similar_to", pattern: "kth in order of a collection" },
    { number: 1060, title: "Missing Element in Sorted Array", relation: "similar_to", pattern: "count values missing below a bound" },
  ],
  code: python,
  commonChanges: [
    { name: "Odd integers", text: "Start from 2k - 1 and skip removed odd values." },
    { name: "Sorted removals", text: "Sort the removed values and use binary search per query." },
    { name: "Offline queries", text: "Process all queries together with a persistent structure when ranges overlap." },
  ],
  patterns: [
    { name: "Start at 2k", text: "The kth even is 2k; each removed even at or below the answer pushes it up by two." },
    { name: "Order matters", text: "Check removed values in increasing order so one push cannot be missed." },
  ],
};
