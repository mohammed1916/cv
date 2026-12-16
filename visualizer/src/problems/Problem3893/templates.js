import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Intervals",
  pattern: "Count intervals touching a centre",
  templateName: "earliest-end-greedy",
  title: "Maximum team size with overlapping intervals",
  similarProblems: [
    { number: 435, title: "Non-overlapping Intervals", relation: "similar_to", pattern: "overlap test on interval ends" },
    { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "overlap logic for intervals" },
    { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "maximum number of intervals alive at once" },
  ],
  code: python,
  commonChanges: [
    { name: "Everyone overlaps everyone", text: "If all members must overlap each other, the answer is the largest point of overlap, found with a sweep." },
    { name: "Faster scan", text: "Sort the ends and sweep for O(n log n) instead of testing each centre." },
    { name: "Touching counts", text: "Treat ends that touch as overlap by using <=, or not by using <." },
  ],
  patterns: [
    { name: "Overlap test", text: "Two intervals overlap when max of the starts is at most min of the ends." },
    { name: "Try each centre", text: "For each interval as the centre, count all intervals that touch it." },
  ],
};
