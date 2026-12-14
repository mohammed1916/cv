// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_recolors(blocks, k):\n    white = blocks[:k].count('W')\n    best = white\n    for start in range(1, len(blocks) - k + 1):\n        if blocks[start - 1] == 'W':\n            white -= 1\n        if blocks[start + k - 1] == 'W':\n            white += 1\n        best = min(best, white)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "minimum-recolors-to-get-k-consecutive-black-blocks",
  title: "Minimum Recolors to Get K Consecutive Black Blocks",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Slide a window of k blocks and track how many white blocks it holds, since each white block needs one recolor." }],
};
