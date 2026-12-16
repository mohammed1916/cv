// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: earliest finish across two routes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1235, title: "Maximum Profit in Job Scheduling", relation: "similar_to", pattern: "time-based choices" },
  { number: 435, title: "Non-overlapping Intervals", relation: "similar_to", pattern: "greedy by finish time" },
];

const CODE = "def earliest_finish(land, water):\n    best = float(\"inf\")\n    for ls, ld in land:\n        for ws, wd in water:\n            best = min(best, max(ls + ld, ws) + wd)\n    for ws, wd in water:\n        for ls, ld in land:\n            best = min(best, max(ws + wd, ls) + ld)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Earliest finish across two routes",
  templateName: "earliest-finish-two-routes",
  title: "Earliest Finish Time for Land and Water Rides II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rides", text: "Two ride types each have a window and a duration." },
    { name: "Transfer", text: "Switching routes takes time." },
    { name: "Finish", text: "The answer is the earliest finish." },
  ],
  patterns: [
    { name: "Sort by start", text: "Process rides in start order." },
    { name: "Track best finish", text: "Keep the best finish per route type." },
  ],
};
