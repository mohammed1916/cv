// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the right-to-left merge: a running block absorbs an earlier value when that value is not larger than the block.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'running total that restarts when a new start is better' },
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'scan from the end, keeping one running value that decides the next step' },
];

const CODE = `def largest_after_merges(nums):
    current = nums[-1]                  # the block being built from the right
    best = current
    for i in range(len(nums) - 2, -1, -1):
        if nums[i] <= current:
            current += nums[i]          # merge the earlier value into the block
        else:
            current = nums[i]           # start a new block
        best = max(best, current)
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Scan from one end and merge when allowed',
  templateName: 'right-to-left-merge',
  title: 'Largest value after merging neighbours that are not larger',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Scan left to right if the merge is allowed in that direction.' },
    { name: 'Comparison', text: 'Change the merge test to match the stated rule.' },
    { name: 'Final answer', text: 'Return the largest block seen, as above, or the whole sum if only that is wanted.' },
  ],
  patterns: [
    { name: 'Greedy from one end', text: 'Merging from the right keeps the largest block as large as possible.' },
    { name: 'Merge only when allowed', text: 'A block takes the earlier value only when the rule allows it.' },
    { name: 'Track the best block', text: 'The answer is the largest block at any point.' },
  ],
};
