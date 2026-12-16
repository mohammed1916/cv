// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def min_mountain_sum(nums):
    n = len(nums)
    best = -1
    for j in range(1, n - 1):
        left = [v for v in nums[:j] if v < nums[j]]
        right = [v for v in nums[j + 1:] if v < nums[j]]
        if left and right:                 # the middle must be higher than both sides
            total = min(left) + nums[j] + min(right)
            best = total if best == -1 else min(best, total)
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Middle with the smallest lower neighbours',
  templateName: 'middle-smallest-sides',
  title: 'Smallest sum of a peak triplet',
  similarProblems: [
    { number: 2874, title: "Maximum Value of an Ordered Triplet II", relation: "similar_to", pattern: "prefix and suffix extremes around a middle index" },
    { number: 334, title: "Increasing Triplet Subsequence", relation: "similar_to", pattern: "three positions with a value order" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Faster scan", text: "Use prefix and suffix minimums so each middle costs constant time." },
    { name: "Shape", text: "Change the comparisons for a valley instead of a peak." },
    { name: "No triplet", text: "Return the sentinel when no middle has a smaller value on both sides." },
  ],
  patterns: [
    { name: "Middle decides", text: "Each middle index is a candidate for the centre of the triplet." },
    { name: "Smallest on each side", text: "The smallest valid side value gives the smallest total." },
    { name: "Precompute sides", text: "Side minimums can be built once and reused." },
  ],
};
