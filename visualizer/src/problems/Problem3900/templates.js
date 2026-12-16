import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Balanced window with one swap",
  templateName: "balance-first-index",
  title: "Longest balanced substring after one swap",
  similarProblems: [
    { number: 525, title: "Contiguous Array", relation: "variation_of", pattern: "longest window with equal zeros and ones" },
    { number: 1004, title: "Max Consecutive Ones III", relation: "similar_to", pattern: "longest window with a limited number of fixes" },
    { number: 1208, title: "Get Equal Substrings Within Budget", relation: "similar_to", pattern: "longest window under an allowance" },
  ],
  code: python,
  commonChanges: [
    { name: "No swap", text: "Drop the swap test and keep only a gap of zero, which is the contiguous array problem solved with prefix sums." },
    { name: "Up to k swaps", text: "Allow a gap of up to 2k when enough spare characters sit outside the window." },
    { name: "Flip instead of swap", text: "A flip changes the gap by one, so the allowed gaps change." },
  ],
  patterns: [
    { name: "Gap of ones minus zeros", text: "A window is fixed by one swap when the gap is 0, or 2 with a spare zero outside, or -2 with a spare one outside." },
    { name: "Brute force over windows", text: "Check each window using counts of ones and zeros, then verify what remains outside." },
  ],
};
