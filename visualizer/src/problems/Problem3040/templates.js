// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_operations(nums):
    n = len(nums)
    best = 0
    targets = {nums[0] + nums[1], nums[n - 2] + nums[n - 1], nums[0] + nums[n - 1]}
    for target in targets:
        memo = {}
        def go(l, r):
            if r - l + 1 < 2:
                return 0
            if (l, r) in memo:
                return memo[(l, r)]
            res = 0
            if nums[l] + nums[l + 1] == target:
                res = max(res, 1 + go(l + 2, r))
            if nums[r] + nums[r - 1] == target:
                res = max(res, 1 + go(l, r - 2))
            if nums[l] + nums[r] == target:
                res = max(res, 1 + go(l + 1, r - 1))
            memo[(l, r)] = res
            return res
        best = max(best, go(0, n - 1))
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Memoised ranges with a fixed sum',
  templateName: 'memo-range-fixed-sum',
  title: 'Most pair removals that share the same sum',
  similarProblems: [
    { number: 3038, title: 'Maximum Number of Operations With the Same Score I', relation: 'variation_of', pattern: 'the simpler version that only removes from the front' },
    { number: 486, title: 'Predict the Winner', relation: 'similar_to', pattern: 'memoised choices from the two ends of an array' },
    { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'interval DP over left and right ends' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Choice of first score', text: 'The first move can give three different scores, so run the memo once for each.' },
    { name: 'Fewer options', text: 'Removing only from the ends in pairs removes one branch of the recursion.' },
  ],
  patterns: [
    { name: 'State is an interval', text: 'The remaining array is always a contiguous window, so left and right index it.' },
    { name: 'Memoise per score', text: 'Cache results by window for a fixed score.' },
  ],
};
