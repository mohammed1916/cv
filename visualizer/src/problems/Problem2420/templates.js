// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def good_indices(nums, k):
    n = len(nums)
    dec = [1] * n                     # length of the non-increasing run ending at j
    for j in range(1, n):
        dec[j] = dec[j - 1] + 1 if nums[j - 1] >= nums[j] else 1
    inc = [1] * n                     # length of the non-decreasing run starting at j
    for j in range(n - 2, -1, -1):
        inc[j] = inc[j + 1] + 1 if nums[j] <= nums[j + 1] else 1
    return [i for i in range(k, n - k) if dec[i - 1] >= k and inc[i + 1] >= k]
`;

export const template = {
  category: 'Arrays',
  pattern: 'Run lengths from both sides',
  templateName: 'two-run-lengths',
  title: 'Positions with a falling run before and a rising run after',
  similarProblems: [
    { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "prefix and suffix arrays" },
    { number: 42, title: "Trapping Rain Water", relation: "similar_to", pattern: "precompute from both sides" },
    { number: 135, title: "Candy", relation: "similar_to", pattern: "left and right passes" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Strict or not", text: "Decide whether runs may include equal values." },
    { name: "Larger k", text: "If the window width k changes, run lengths must be at least k on both sides." },
  ],
  patterns: [
    { name: "Left run", text: "Left run is the length of the non-increasing stretch ending just before i." },
    { name: "Right run", text: "Right run is the length of the non-decreasing stretch starting just after i." },
  ],
};
