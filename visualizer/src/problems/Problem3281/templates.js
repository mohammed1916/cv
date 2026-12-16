// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: search the minimum gap. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1552, title: "Magnetic Force Between Two Balls", relation: "similar_to", pattern: "binary search on the gap" },
  { number: 1482, title: "Minimum Number of Days to Make m Bouquets", relation: "similar_to", pattern: "binary search on an answer" },
];

const CODE = "def maximize_score_in_ranges(start, d):\n    starts = sorted(start)\n\n    def fits(score):\n        position = starts[0]\n        for value in starts[1:]:\n            position = max(value, position + score)\n            if position > value + d:\n                return False\n        return True\n\n    low, high = 0, starts[-1] + d - starts[0]\n    while low < high:\n        mid = (low + high + 1) // 2\n        if fits(mid):\n            low = mid\n        else:\n            high = mid - 1\n    return low\n";

export const template = {
  category: "Binary Search",
  pattern: "Search the minimum gap",
  templateName: "search-minimum-gap",
  title: "Maximize Score of Numbers in Ranges",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Intervals", text: "Each range gives a starting point for each number." },
    { name: "Score", text: "The score is the smallest difference between chosen numbers." },
    { name: "Gap", text: "A gap is feasible when enough numbers can be chosen." },
  ],
  patterns: [
    { name: "Binary search the gap", text: "Search the largest feasible gap." },
    { name: "Greedy check", text: "Pick the leftmost valid point for each range." },
  ],
};
