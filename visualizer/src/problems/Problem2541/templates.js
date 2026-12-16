// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running difference: each position needs a signed offset, and the offsets must sum to zero.

const SIMILAR = [
  { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'total moves come from the gap to a shared target' },
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'keep a running state and update it one step at a time' },
];

const CODE = `def min_operations(nums1, nums2, k):
    if k == 0:
        return 0 if nums1 == nums2 else -1
    total = 0
    surplus = 0
    for a, b in zip(nums1, nums2):
        diff = b - a
        if diff % k != 0:
            return -1
        step = diff // k
        total += abs(step)
        surplus += step                # each move adds to one side and takes from the other
    return total // 2 if surplus == 0 else -1
`;

export const template = {
  category: 'Greedy',
  pattern: 'Balanced offsets',
  templateName: 'signed-offset-balance',
  title: 'Minimum operations to make array equal II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step size', text: 'Change the divisor k; a position whose gap is not divisible by k cannot match.' },
    { name: 'Zero step', text: 'When k is zero, the arrays must already match.' },
  ],
  patterns: [
    { name: 'Sum of signed steps', text: 'The steps must cancel out, so the operation count is half the total absolute step.' },
    { name: 'Divisibility filter', text: 'Test each gap for divisibility before adding it to the totals.' },
  ],
};
