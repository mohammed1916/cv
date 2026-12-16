// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template cuts the circle at every start, then splits the line into at most k pieces with a DP over cut points.

const SIMILAR = [
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'split an array into pieces, each scored by its values' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'split into at most k pieces with a DP over cuts' },
];

const CODE = `def max_cyclic_partition_score(nums, k):
    n = len(nums)
    best = float("-inf")
    for start in range(n):
        line = nums[start:] + nums[:start]   # cut the circle here
        best = max(best, best_line_split(line, k))
    return best

def best_line_split(arr, k):
    n = len(arr)
    NEG = float("-inf")
    # dp[j][i]: best score using j pieces for the first i values
    dp = [[NEG] * (n + 1) for _ in range(k + 1)]
    dp[0][0] = 0
    for j in range(1, k + 1):
        for i in range(1, n + 1):
            for s in range(i):
                piece = arr[s:i]
                dp[j][i] = max(dp[j][i], dp[j - 1][s] + max(piece) - min(piece))
    return max(dp[j][n] for j in range(1, k + 1))
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Cut the circle, then partition',
  templateName: 'circle-cut-partition',
  title: 'Maximize cyclic partition score',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Piece score', text: 'Change the piece score when it is not the range.' },
    { name: 'Piece count', text: 'Change the outer loop limit when the number of pieces is fixed.' },
  ],
  patterns: [
    { name: 'Cut at each start', text: 'A circle becomes a line once a cut point is chosen, so each start is tried.' },
    { name: 'DP over cut points', text: 'Each prefix uses a set number of pieces, and the best split is built from smaller prefixes.' },
  ],
};
