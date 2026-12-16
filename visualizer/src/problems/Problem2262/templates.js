// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Contribution by last occurrence',
  templateName: 'approach-contribution-by-last-occurrence',
  title: 'Total Appeal of A String',
  similarProblems: [
    { number: 828, title: "Count Unique Characters of All Substrings of a Given String", relation: "similar_to", pattern: "add each letter contribution between neighbouring equal letters" },
    { number: 907, title: "Sum of Subarray Minimums", relation: "similar_to", pattern: "count how many substrings each element contributes to" },
    { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "remember the last index of each letter" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Unique letters only", text: "To count letters that appear exactly once in a substring, use both the previous and the next equal letter as boundaries." },
    { name: "Per-length sum", text: "To report the total for substrings of one length, use a window with a count of distinct letters." },
  ],
  patterns: [
    { name: "Running appeal", text: "The appeal of substrings ending at i grows by i minus the last index of that letter." },
    { name: "Add every end", text: "Add that running value at every position to get the grand total." },
  ],
};
