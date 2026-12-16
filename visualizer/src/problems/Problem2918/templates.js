// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Only one similar problem is listed: no second close match is certain enough to name.

const CODE = `def min_equal_sum(nums1, nums2):
    z1 = nums1.count(0)
    z2 = nums2.count(0)
    low1 = sum(nums1) + z1               # each zero becomes at least one
    low2 = sum(nums2) + z2
    if z1 == 0 and z2 == 0:
        return low1 if low1 == low2 else -1
    if z1 == 0:
        return low1 if low1 >= low2 else -1
    if z2 == 0:
        return low2 if low2 >= low1 else -1
    return max(low1, low2)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Minimum totals with placeholders',
  templateName: 'placeholder-minimum-totals',
  title: 'Smallest equal sum after replacing zeros with positive values',
  similarProblems: [
    { number: 1775, title: "Equal Sum Arrays With Minimum Number of Operations", relation: "similar_to", pattern: "compare two sums and close the gap with greedy changes" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Replacement range", text: "Change the minimum added per placeholder if the rule differs." },
    { name: "Equal case", text: "With no placeholders, the totals must already match." },
    { name: "Upper bound", text: "Add a cap on the replacement if one is stated." },
  ],
  patterns: [
    { name: "Fill with the least", text: "Each zero is set to its smallest allowed value to find the lowest total." },
    { name: "Side with no zeros is fixed", text: "A side without placeholders cannot grow, so the other side must reach it." },
    { name: "Max of the two minimums", text: "With placeholders on both sides, the larger minimum is always reachable." },
  ],
};
