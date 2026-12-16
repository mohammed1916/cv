// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy segment DP: cut the string where each part has equal counts, using the fewest parts.

const SIMILAR = [
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'dynamic programming over prefixes of the string' },
];

const CODE = `def min_partitions(s):
    n = len(s)
    dp = [0] + [float("inf")] * n        # fewest parts for each prefix
    for end in range(1, n + 1):
        counts = {}
        best_ok = False
        for start in range(end - 1, -1, -1):
            ch = s[start]
            counts[ch] = counts.get(ch, 0) + 1
            if len(set(counts.values())) == 1:    # all letters in the segment appear equally often
                dp[end] = min(dp[end], dp[start] + 1)
    return dp[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix DP with a segment test',
  templateName: 'prefix-dp-segment-test',
  title: 'Minimum substring partition of equal character frequency',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment test', text: 'Change the balance test when the rule is not equal counts.' },
    { name: 'Objective', text: 'Use a max or a count when the answer is not the fewest parts.' },
  ],
  patterns: [
    { name: 'Prefix DP', text: 'dp[end] is the best answer for the first end characters.' },
    { name: 'Segment test', text: 'A candidate segment is accepted only when its counts pass the rule.' },
  ],
};
