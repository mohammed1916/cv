// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "longest run of a value" },
  { number: 1446, title: "Consecutive Characters", relation: 'similar_to', pattern: "longest repeated run" },
  { number: 896, title: "Monotonic Array", relation: 'similar_to', pattern: "scan for a pattern" },
];

export const template = {
  category: "Array",
  pattern: "Longest run of the maximum",
  templateName: "longest-subarray-with-maximum-bitwise-and",
  title: "Longest Subarray With Maximum Bitwise AND",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "OR version", text: "For OR, the longest subarray is the whole array." },
    { name: "Count runs", text: "Count the runs instead of the longest." },
  ],
  patterns: [
    { name: "AND is at most min", text: "An AND never exceeds the smallest value in the subarray." },
    { name: "Max run", text: "So only runs of the maximum value can win." },
  ],
};
