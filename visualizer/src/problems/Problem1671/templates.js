// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-sided chain: longest increasing run ending at each index, then from its start, combined at a peak.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'best chain length ending at each index' },
  { number: 1964, title: 'Find the Longest Valid Obstacle Course at Each Position', relation: 'similar_to', pattern: 'longest non-decreasing chain ending at each position, using a sorted tail list' },
];

const CODE = `def min_removals(nums):
    n = len(nums)
    up = [1] * n                      # longest strict rise ending at i
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                up[i] = max(up[i], up[j] + 1)
    down = [1] * n                    # longest strict fall starting at i
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            if nums[j] < nums[i]:
                down[i] = max(down[i], down[j] + 1)
    best = 0
    for i in range(1, n - 1):
        if up[i] >= 2 and down[i] >= 2:   # a peak needs a rise on the left and a fall on the right
            best = max(best, up[i] + down[i] - 1)
    return n - best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Left and right chains meet at a peak',
  templateName: 'two-sided-chain-peak',
  title: 'Fewest removals to leave a mountain',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shape rule', text: 'Change the peak test if the shape needs a valley, a plateau, or a longer minimum side.' },
    { name: 'Strict or loose', text: 'Use less-or-equal instead of less-than when repeated values are allowed.' },
    { name: 'Size limit', text: 'With large inputs, replace the inner loop with a sorted tail list and binary search.' },
  ],
  patterns: [
    { name: 'Compute both directions', text: 'One chain from the left and one from the right give every possible peak.' },
    { name: 'Subtract the shared peak', text: 'The peak is counted in both chains, so one is subtracted from their sum.' },
    { name: 'Answer is the complement', text: 'Removals are everything not kept in the best shape.' },
  ],
};
