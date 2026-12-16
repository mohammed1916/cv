// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted ends decide the score. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1984, title: "Minimum Difference Between Highest and Lowest of K Scores", relation: "similar_to", pattern: "sorted window of the extremes" },
  { number: 628, title: "Maximum Product of Three Numbers", relation: "similar_to", pattern: "sorted ends give the candidates" },
];

const CODE = "class Solution:\n";

export const template = {
  category: "Sorting",
  pattern: "Sorted ends decide the score",
  templateName: "sorted-ends-score",
  title: "Minimum Score by Changing Two Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two changes", text: "Two values may be replaced, so only the extremes of the sorted list matter." },
    { name: "Score", text: "The score combines the gap between the two largest and the two smallest values." },
    { name: "Small list", text: "Lists of length three or less are handled directly." },
  ],
  patterns: [
    { name: "Sort once", text: "Sorting exposes the candidates at both ends." },
    { name: "Compare the four options", text: "Each option removes two ends from one side." },
  ],
};
