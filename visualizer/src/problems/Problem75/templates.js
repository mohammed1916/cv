// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Three-way partition",
  templateName: "dutch-flag-partition",
  title: "Sort Colors",
  similarProblems: [
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "three-way partition" },
    { number: 283, title: "Move Zeroes", relation: 'similar_to', pattern: "three-way partition" },
    { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "three-way partition" },
  ],
  code: python,
  commonChanges: [
    { name: "More colours", text: "Use counting for more than three values." },
    { name: "Partition around pivot", text: "Use the same three pointers to partition around any pivot value." },
  ],
  patterns: [
    { name: "Three zones", text: "Keep a front, a middle and a back zone with unknown values between." },
    { name: "Swap in place", text: "Move each value to its zone with one swap." },
  ],
};
