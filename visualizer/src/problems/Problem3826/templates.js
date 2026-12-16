// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses an interval DP over the cut points, keeping the best score for each segment.

const SIMILAR = [
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'DP over the end of each partition with a bounded segment length' },
];

const CODE = `def min_partition_score(vals, k):
    n = len(vals)
    dp = [0] + [float("-inf")] * n   # dp[i] = best score for the first i items
    for i in range(1, n + 1):
        seg_max = float("-inf")
        for j in range(i, max(0, i - k) - 1, -1):
            seg_max = max(seg_max, vals[j - 1])
            dp[i] = max(dp[i], dp[j - 1] + seg_max)
    return dp[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Partition DP',
  templateName: 'partition-dp-segment',
  title: 'Minimum partition score',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment value', text: 'Change the segment score to the statement rule, such as max, min or sum.' },
    { name: 'Objective', text: 'Use min instead of max when the statement minimises.' },
  ],
  patterns: [
    { name: 'Last cut', text: 'Each state asks where the last segment starts.' },
    { name: 'Running segment score', text: 'The score of the segment grows as the start moves left.' },
  ],
};
