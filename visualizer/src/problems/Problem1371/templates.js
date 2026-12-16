// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Equal masks mean an even gap.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1542, title: "Find Longest Awesome Substring", relation: "similar_to", pattern: "parity masks with one allowed odd bit" },
  { number: 525, title: "Contiguous Array", relation: "similar_to", pattern: "equal prefix states mark a balanced span" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix state lookups" },
];

export const template = {
  category: "Prefix Parity Mask",
  pattern: "Equal masks mean an even gap",
  templateName: "equal-masks-mean-an-even-gap",
  title: "Find the Longest Substring Containing Vowels in Even Counts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letter set", text: "Change which letters are tracked." },
    { name: "Odd allowance", text: "Allow one odd letter by testing neighboring masks." },
  ],
  patterns: [
    { name: "First occurrence", text: "Store the earliest index of each mask." },
    { name: "XOR toggling", text: "Each letter flips one bit." },
  ],
};
