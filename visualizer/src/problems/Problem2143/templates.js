// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Map of difference counts',
  templateName: 'problem2143-main',
  title: 'Choose Numbers From Two Arrays in Range',
  similarProblems: [
    { number: 494, title: "Target Sum", relation: "similar_to", pattern: "count the ways to reach a signed difference with a map of sums" },
    { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "split values into two groups with equal totals" },
    { number: 1049, title: "Last Stone Weight II", relation: "similar_to", pattern: "keep a set of reachable differences between two groups" },
  ],
  code: python,
  commonChanges: [
    { name: "Range check", text: "Change what you add up at the end: ways whose difference equals zero, or lies in a window, from the same map." },
    { name: "Third option", text: "If an index may also be skipped, add a third transition that leaves the difference unchanged." },
  ],
  patterns: [
    { name: "Difference as state", text: "Track sum of one side minus the other, so only one number per path is needed." },
    { name: "Counts mod a prime", text: "Counts grow fast, so keep every tally under the required modulus." },
  ],
};
