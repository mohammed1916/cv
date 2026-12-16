// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def minimum_recolors(blocks, k):\n    white = blocks[:k].count('W')\n    best = white\n    for start in range(1, len(blocks) - k + 1):\n        if blocks[start - 1] == 'W':\n            white -= 1\n        if blocks[start + k - 1] == 'W':\n            white += 1\n        best = min(best, white)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "minimum-recolors-to-get-k-consecutive-black-blocks",
  title: "Minimum Recolors to Get K Consecutive Black Blocks",
  similarProblems: [
    { number: 643, title: "Maximum Average Subarray I", relation: "similar_to", pattern: "fixed-size sliding window" },
    { number: 1456, title: "Maximum Number of Vowels in a Substring of Given Length", relation: "similar_to", pattern: "count a feature inside a fixed window" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Longest run instead", text: "For the longest run of white blocks within a limit, use a variable-size window." },
    { name: "Several colors", text: "Count the unwanted color in the window; the minimum over windows is the answer." },
  ],
  patterns: [
    { name: "Window count", text: "Count whites in the first k blocks, then slide by adding one and removing one." },
    { name: "Track the minimum", text: "Keep the smallest white count seen across all windows." },
  ],
};
