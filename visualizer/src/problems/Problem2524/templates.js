// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Slide a window of fixed length, keep each value's count up to date as values enter and leave, and keep the largest score.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "a sliding window with counts" },
  { number: 239, title: "Sliding Window Maximum", relation: "general_pattern", pattern: "a window that updates in place" },
  { number: 1004, title: "Max Consecutive Ones III", relation: "general_pattern", pattern: "a window with a count rule" },
];

const CODE = `def best_window_score(nums, k, power_term):
    count = {}
    best = None
    for i, x in enumerate(nums):
        count[x] = count.get(x, 0) + 1          # value enters the window
        if i >= k:
            y = nums[i - k]                     # value leaves the window
            count[y] -= 1
            if count[y] == 0:
                del count[y]
        if i >= k - 1:
            score = sum(power_term(v, c) for v, c in count.items())
            best = score if best is None else max(best, score)
    return best
`;

export const template = {
  category: "Sliding Window",
  pattern: "Sliding window with counts of a power term",
  templateName: "sliding-window-count-power",
  title: "Maximum frequency score of a subarray",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Power", text: "Change the exponent when the score uses another power." },
    { name: "Window length", text: "Change k for another window size." },
    { name: "Modulus", text: "Reduce each term when the score is large." },
  ],
  patterns: [
    { name: "Enter and leave", text: "Each step adds one value and removes one value from the window." },
    { name: "Keep counts live", text: "The counts change only at the two window ends." },
    { name: "Best window", text: "The answer is the best score across all full windows." },
  ],
};
