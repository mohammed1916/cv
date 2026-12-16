// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval DP: score every block from short to long and keep the best of the deletion choices.

const SIMILAR = [
  { number: 1000, title: 'Minimum Cost to Merge Stones', relation: 'similar_to', pattern: 'interval DP over contiguous blocks' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'interval DP over contiguous blocks, shortest first' },
];

const CODE = `from functools import lru_cache

def max_score_after_deletions(nums):
    n = len(nums)

    @lru_cache(maxsize=None)
    def best(i, j):
        if i > j:
            return 0
        result = 0
        for k in range(i, j + 1):
            # delete the block [i, k] first, then solve the remainder
            result = max(result, sum(nums[i:k + 1]) + best(k + 1, j))
        return result

    return best(0, n - 1)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP over blocks',
  templateName: 'interval-block-dp',
  title: 'Best score from deleting contiguous blocks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change the block score from a sum to a product or a count.' },
    { name: 'Deletion', text: 'Allow deletions from either end when the rule is different.' },
    { name: 'Objective', text: 'Use min instead of max when the goal is smallest.' },
  ],
  patterns: [
    { name: 'Shortest first', text: 'Smaller intervals are solved before the ones that contain them.' },
    { name: 'Choose a cut', text: 'Each interval tries each cut point and keeps the best result.' },
  ],
};
