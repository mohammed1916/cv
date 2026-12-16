import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Per-user sliding limit",
  templateName: "sorted-greedy-limit",
  title: "Maximum requests without violating the limit",
  similarProblems: [
    { number: 362, title: "Design Hit Counter", relation: "similar_to", pattern: "count events inside a time window" },
    { number: 933, title: "Number of Recent Calls", relation: "similar_to", pattern: "drop events that fall out of a window" },
    { number: 2402, title: "Meeting Rooms III", relation: "similar_to", pattern: "process events in time order under a capacity" },
  ],
  code: python,
  commonChanges: [
    { name: "Global limit", text: "Drop the grouping by user and apply the limit to the whole stream." },
    { name: "Half-open window", text: "If the window excludes its right end, change the gap test from > span to >= span." },
    { name: "Weighted requests", text: "If requests have weights, keep a running weight and compare it to the limit instead of a count." },
  ],
  patterns: [
    { name: "Group, sort, keep", text: "Group by user, sort the times, and keep a request when fewer than k kept ones fall in its window." },
    { name: "Greedy is safe", text: "Keeping the earliest possible requests never blocks a later feasible one." },
  ],
};
