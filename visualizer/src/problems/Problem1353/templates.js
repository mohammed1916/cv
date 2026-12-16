// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Earliest deadline first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 435, title: "Non-overlapping Intervals", relation: "similar_to", pattern: "greedy choice by end time" },
  { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "heap of end times as time advances" },
  { number: 452, title: "Minimum Number of Arrows to Burst Balloons", relation: "similar_to", pattern: "sort intervals and sweep" },
];

export const template = {
  category: "Greedy with Heap",
  pattern: "Earliest deadline first",
  templateName: "earliest-deadline-first",
  title: "Maximum Number of Events That Can Be Attended",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Constraint", text: "Limit how many events can run in one day." },
    { name: "Order", text: "Sort by start day, then use end day in the heap." },
  ],
  patterns: [
    { name: "Deadline first", text: "Doing the most urgent task keeps later choices open." },
    { name: "Sweep the days", text: "Add new events, expire old ones, then act." },
  ],
};
