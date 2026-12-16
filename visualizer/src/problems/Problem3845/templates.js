import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Sliding Window",
  pattern: "Grow window under a range bound",
  templateName: "problem3845-main",
  title: "Maximum Subarray XOR with Bounded Range",
  similarProblems: [
    { number: 1438, title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", relation: "similar_to", pattern: "window kept while max minus min is within a limit" },
    { number: 2444, title: "Count Subarrays With Fixed Bounds", relation: "similar_to", pattern: "maximum and minimum of the window decide validity" },
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "search for the largest XOR" },
  ],
  code: python,
  commonChanges: [
    { name: "Count instead of maximise", text: "Count windows whose range stays within k instead of taking the largest XOR." },
    { name: "Faster scan", text: "Use monotone deques for max and min and a prefix XOR so each window XOR is x[r] ^ x[l-1]." },
    { name: "Other aggregate", text: "Replace XOR with sum or AND; running AND only shrinks." },
  ],
  patterns: [
    { name: "Break early", text: "Once max minus min exceeds k, longer windows from that start cannot be valid." },
    { name: "Running XOR", text: "Fold each new value into the XOR as the window grows." },
  ],
};
