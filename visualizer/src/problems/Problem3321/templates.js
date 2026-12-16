// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "keep a window and its top values" },
  { number: 480, title: "Sliding Window Median", relation: "similar_to", pattern: "keep two sorted halves of a window" },
];

const CODE = "def x_sum(nums, k, x):\n    out = []\n    for i in range(len(nums) - k + 1):\n        count = Counter(nums[i:i + k])\n        top = sorted(count.items(), key=lambda kv: (-kv[1], -kv[0]))[:x]\n        out.append(sum(v * c for v, c in top))\n    return out\n";

export const template = {
  category: "Sliding Window",
  pattern: "Top-x sum in each window",
  templateName: "window-top-x-sum",
  title: "Find X-Sum of All K-Long Subarrays II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Window", text: "Each window of length k is handled." },
    { name: "Top x", text: "Only the x most frequent values count." },
    { name: "Ties", text: "Ties go to the larger value." },
  ],
  patterns: [
    { name: "Count then pick", text: "Count, then keep the best." },
    { name: "Sliding update", text: "Update counts as the window moves." },
    { name: "Tie order", text: "Use a fixed tie rule." },
  ],
};
