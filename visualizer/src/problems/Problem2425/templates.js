// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Each value of one array is paired with every value of the other, so a value survives the xor only when the other array has an odd length.',
  templateName: 'bitwise-xor-of-all-pairings',
  title: 'Bitwise XOR of All Pairings',
  similarProblems: [
    { number: 136, title: "Single Number", relation: "similar_to", pattern: "xor cancels equal values" },
    { number: 1835, title: "Find XOR Sum of All Pairs Bitwise AND of Two Arrays", relation: "similar_to", pattern: "reason about parity of pair counts" },
  ],
  code: python,
  commonChanges: [
    { name: "Both even", text: "If both arrays have even length every value cancels and the answer is zero." },
    { name: "Single array", text: "For one array xor the full list directly." },
  ],
  patterns: [
    { name: "Odd count survives", text: "A value from nums1 appears len(nums2) times in the pairings, so it only counts if that is odd." },
    { name: "Xor of each side", text: "Xor the arrays that survive." },
  ],
};
