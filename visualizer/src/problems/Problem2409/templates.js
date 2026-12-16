// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: "general_pattern", pattern: "compare start and end of two ranges" },
  { number: 1851, title: "Minimum Interval to Include Each Query", relation: "general_pattern", pattern: "sort ranges and check which ones cover a point" },
];

const CODE = "def days_together(a, b):\n    start = max(day_number(a[0]), day_number(b[0]))\n    end = min(day_number(a[1]), day_number(b[1]))\n    return max(0, end - start + 1)\n";

export const template = {
  category: "Interval Overlap",
  pattern: "Overlap of two date ranges",
  templateName: "interval-overlap-days",
  title: "Count Days Spent Together",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Latest start", text: "The shared period starts at the later of the two starts." },
    { name: "Earliest end", text: "It ends at the earlier of the two ends." },
    { name: "Empty", text: "If the start passes the end, the answer is zero." },
  ],
  patterns: [
    { name: "Convert to a number", text: "Dates become day counts so subtraction works." },
    { name: "Intersection", text: "Overlap is max of starts and min of ends." },
    { name: "Inclusive count", text: "Both endpoints add one day." },
  ],
};
