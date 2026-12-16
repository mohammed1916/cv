import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Longest valid suffix",
  templateName: "suffix-scan",
  title: "Minimum prefix removal to make array strictly increasing",
  similarProblems: [
    { number: 1800, title: "Maximum Ascending Subarray Sum", relation: "similar_to", pattern: "find a strictly increasing run by comparing neighbours" },
    { number: 674, title: "Longest Continuous Increasing Subsequence", relation: "similar_to", pattern: "strictly increasing run found in one scan" },
  ],
  code: python,
  commonChanges: [
    { name: "Decreasing order", text: "Flip the comparison to keep a strictly decreasing suffix." },
    { name: "Allow equal values", text: "Use a non-strict comparison to keep a non-decreasing suffix." },
    { name: "Remove from the other end", text: "Scan from the left to find the longest valid prefix and cut the suffix." },
  ],
  patterns: [
    { name: "Scan from the right", text: "Move left while each value is smaller than its right neighbour; the stop index is the answer." },
    { name: "Edge cases", text: "A single element or an already increasing array removes nothing; a fully falling array leaves one element." },
  ],
};
