// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "keep a window and its extreme" },
  { number: 480, title: "Sliding Window Median", relation: "similar_to", pattern: "keep the middle value of a window" },
];

const CODE = "def beauty(nums, k, x):\n    out = []\n    for i in range(len(nums) - k + 1):\n        window = sorted(v for v in nums[i:i + k] if v < 0)\n        out.append(window[x - 1] if len(window) >= x else 0)\n    return out\n";

export const template = {
  category: "Sliding Window",
  pattern: "Kth smallest in a sliding window",
  templateName: "sliding-window-kth",
  title: "Sliding Subarray Beauty",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Negative values", text: "Only negatives count toward beauty." },
    { name: "Position x", text: "The answer is the x-th smallest negative." },
    { name: "Short window", text: "Fewer than x negatives gives zero." },
  ],
  patterns: [
    { name: "Slide window", text: "Each window is checked once." },
    { name: "Sorted order", text: "Sorting the window gives the x-th smallest." },
    { name: "Default value", text: "Return zero when the count is short." },
  ],
};
