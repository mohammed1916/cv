// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is one pass that keeps the best run ending at each index for each phase of the shape.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best run ending at each index, carried forward' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track best runs ending here, as in a running DP' },
];

const CODE = `def max_trionic_sum(nums):
    NEG = float("-inf")
    up = [NEG] * len(nums)               # best rising run ending at i
    down = [NEG] * len(nums)             # best falling run ending at i
    final = [NEG] * len(nums)            # best rising run after a falling one
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            up[i] = max(up[i - 1], nums[i - 1]) + nums[i]
            final[i] = max(final[i - 1], down[i - 1]) + nums[i]
        elif nums[i] < nums[i - 1]:
            down[i] = max(up[i - 1], down[i - 1]) + nums[i]
    return max(final, default=NEG)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Phase-by-phase running DP',
  templateName: 'phase-run-dp',
  title: 'Trionic array sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Phases', text: 'Add one DP array for each extra phase of the shape.' },
    { name: 'Equal values', text: 'Adjust the comparisons when equal neighbours are allowed.' },
  ],
  patterns: [
    { name: 'State per phase', text: 'Each index keeps the best value for every phase it can be in.' },
    { name: 'Carry forward', text: 'A phase can start from the best finished phase before it.' },
  ],
};
