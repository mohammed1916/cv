// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "general_pattern", pattern: "find the value that occurs once" },
  { number: 448, title: "Find All Numbers Disappeared in an Array", relation: "general_pattern", pattern: "count presence across positions" },
];

const CODE = "def largest_almost_missing(nums, k):\n    count = Counter(nums)\n    almost = [v for v in count if count[v] == 1]\n    return max(almost, default=-1)\n";

export const template = {
  category: "Math",
  pattern: "Count appearances and find the unique one",
  templateName: "appearance-count-unique",
  title: "Find the Largest Almost Missing Integer",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Almost missing", text: "A value appears exactly once." },
    { name: "Largest", text: "The answer is the largest of those values." },
    { name: "Default", text: "Return minus one when none exist." },
  ],
  patterns: [
    { name: "Frequency count", text: "Count occurrences first." },
    { name: "Filter", text: "Keep values with the target count." },
    { name: "Max with default", text: "Handle the empty case." },
  ],
};
